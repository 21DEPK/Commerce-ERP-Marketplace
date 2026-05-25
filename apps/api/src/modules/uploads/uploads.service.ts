import { Injectable } from "@nestjs/common";
import { mkdir, writeFile } from "fs/promises";
import { join } from "path";
import { randomUUID } from "crypto";
import type { UploadedFile } from "@commerce/shared-types";
import { PrismaService } from "../../prisma/prisma.service";

@Injectable()
export class UploadsService {
  private uploadDir = process.env.UPLOAD_DIR ?? "./uploads";

  constructor(private prisma: PrismaService) {}

  async save(file: Express.Multer.File): Promise<UploadedFile> {
    await mkdir(this.uploadDir, { recursive: true });
    const id = randomUUID();
    const filename = `${id}-${file.originalname}`;
    const path = join(this.uploadDir, filename);
    await writeFile(path, file.buffer);

    const record = await this.prisma.uploadedFile.create({
      data: {
        filename: file.originalname,
        path,
        mimeType: file.mimetype,
        size: file.size,
        url: `/uploads/${filename}`,
      },
    });

    return {
      id: record.id,
      url: record.url,
      filename: record.filename,
      mimeType: record.mimeType,
      size: record.size,
    };
  }
}
