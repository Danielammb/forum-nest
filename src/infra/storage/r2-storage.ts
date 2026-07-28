import {
  Uploader,
  UploadParams,
} from "@/domain/forum/application/storage/uploader";
import { PutObjectCommand, S3Client } from "@aws-sdk/client-s3";
import { randomUUID } from "node:crypto";
import { EnvService } from "../env/env.service";
import { Injectable } from "@nestjs/common";

@Injectable()
export class R2Storage implements Uploader {
  private client: S3Client | null;

  constructor(private envService: EnvService) {
    const endpoint = envService.get("CLOUDFLARE_ENDPOINT") || "";
    const accessKeyId = envService.get("CLOUDFLARE_ACCESS_KEY_ID") || "";
    const secretAccessKey =
      envService.get("CLOUDFLARE_SECRET_ACCESS_KEY") || "";

    this.client = new S3Client({
      region: "auto",
      credentials: {
        accessKeyId,
        secretAccessKey,
      },
      endpoint,
    });
  }

  async upload(params: UploadParams): Promise<{ url: string }> {
    const filename = randomUUID() + "-" + params.fileName;
    const Bucket = this.envService.get("CLOUDFLARE_BUCKET_NAME");
    if (this.client && this.client.send) {
      await this.client.send(
        new PutObjectCommand({
          Bucket,
          Key: filename,
          Body: params.body,
          ContentType: params.fileType,
        }),
      );
    }

    return {
      url: filename,
    };
  }
}
