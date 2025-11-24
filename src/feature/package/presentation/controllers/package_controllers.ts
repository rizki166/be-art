






import { Body, Controller, Delete, Get, Param, Post } from "@nestjs/common";
import { PackageService } from "../../application/package_service";
import { PackageRequest } from "../../domain/model/request/package_request";

@Controller("API/package")
export class PackageController {
    constructor(private readonly packageService: PackageService) {}

@Get('all')
getPackages() {
  return this.packageService.getPackages();
}

@Get(':id')
getPackageById(@Param('id') id: number) {
  return this.packageService.getPackageById(id);
}
@Post('create')
createPackage(@Body() data: PackageRequest) {
  return this.packageService.createPackage(data);
}
@Post('update/:id')
updatePackage(@Body() data: PackageRequest, @Param('id') id: number) {
  return this.packageService.updatePackage(data, id);
}
@Delete ('delete/:id')
deletePackage(@Param('id') id: number) {
  return this.packageService.deletePackage(id);
}
}

