import {
  ConflictException,
  Injectable,
  UnauthorizedException,
} from "@nestjs/common";
import { ConfigService } from "@nestjs/config";
import { JwtService } from "@nestjs/jwt";
import * as bcrypt from "bcrypt";
import { randomBytes } from "crypto";
import type { AuthTokens, RegisterPayload, User } from "@commerce/shared-types";
import { PrismaService } from "../../prisma/prisma.service";
import { mapUser } from "../../common/utils/map-entities";
import { LoginDto } from "./dto/login.dto";
import { RegisterDto } from "./dto/register.dto";

@Injectable()
export class AuthService {
  constructor(
    private prisma: PrismaService,
    private jwt: JwtService,
    private config: ConfigService,
  ) {}

  async register(dto: RegisterDto): Promise<AuthTokens> {
    const exists = await this.prisma.user.findUnique({
      where: { email: dto.email },
    });
    if (exists) throw new ConflictException("Email already registered");

    const passwordHash = await bcrypt.hash(dto.password, 10);
    const user = await this.prisma.user.create({
      data: {
        email: dto.email,
        name: dto.name,
        passwordHash,
        role: dto.role ?? "customer",
      },
      include: { shop: true },
    });

    return this.issueTokens(user.id, user.email, user.role, user.shop?.id);
  }

  async login(dto: LoginDto): Promise<AuthTokens> {
    const user = await this.prisma.user.findUnique({
      where: { email: dto.email },
      include: { shop: true },
    });
    if (!user) throw new UnauthorizedException("Invalid credentials");

    const valid = await bcrypt.compare(dto.password, user.passwordHash);
    if (!valid) throw new UnauthorizedException("Invalid credentials");

    return this.issueTokens(user.id, user.email, user.role, user.shop?.id);
  }

  async refresh(refreshToken: string): Promise<AuthTokens> {
    const stored = await this.prisma.refreshToken.findUnique({
      where: { token: refreshToken },
      include: { user: { include: { shop: true } } },
    });
    if (!stored || stored.expiresAt < new Date()) {
      throw new UnauthorizedException("Invalid refresh token");
    }

    await this.prisma.refreshToken.delete({ where: { id: stored.id } });
    return this.issueTokens(
      stored.user.id,
      stored.user.email,
      stored.user.role,
      stored.user.shop?.id,
    );
  }

  async me(userId: string): Promise<User> {
    const user = await this.prisma.user.findUniqueOrThrow({
      where: { id: userId },
      include: { shop: true },
    });
    return mapUser(user);
  }

  async logout(userId: string): Promise<void> {
    await this.prisma.refreshToken.deleteMany({ where: { userId } });
  }

  private async issueTokens(
    userId: string,
    email: string,
    role: string,
    shopId?: string,
  ): Promise<AuthTokens> {
    const accessSecret = this.config.get<string>("JWT_ACCESS_SECRET")!;
    const refreshSecret = this.config.get<string>("JWT_REFRESH_SECRET")!;
    const accessExpires = this.config.get<string>("JWT_ACCESS_EXPIRES") ?? "15m";
    const refreshExpires = this.config.get<string>("JWT_REFRESH_EXPIRES") ?? "7d";

    const payload = { sub: userId, email, role, shopId };

    const accessToken = await this.jwt.signAsync(payload, {
      secret: accessSecret,
      expiresIn: accessExpires as `${number}${"s" | "m" | "h" | "d"}`,
    });

    const refreshToken = randomBytes(48).toString("hex");
    const refreshMs = this.parseExpiry(refreshExpires);

    await this.prisma.refreshToken.create({
      data: {
        token: refreshToken,
        userId,
        expiresAt: new Date(Date.now() + refreshMs),
      },
    });

    return {
      accessToken,
      refreshToken,
      expiresIn: this.parseExpiry(accessExpires) / 1000,
    };
  }

  private parseExpiry(exp: string): number {
    const match = /^(\d+)([smhd])$/.exec(exp);
    if (!match) return 900_000;
    const n = Number(match[1]);
    const unit = match[2];
    const mult =
      unit === "s" ? 1000 : unit === "m" ? 60_000 : unit === "h" ? 3_600_000 : 86_400_000;
    return n * mult;
  }
}
