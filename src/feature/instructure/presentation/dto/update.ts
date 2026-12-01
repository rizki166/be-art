import { PartialType } from "@nestjs/mapped-types";
import { CreateNewsDto } from "./create";

export class UpdateNewsDto extends PartialType(CreateNewsDto) {}