import {
  Body,
  Controller,
  Get,
  Param,
  Patch,
  Post,
  UseGuards,
  Query,
} from '@nestjs/common';
import { ProductosService } from './productos.service';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { RolesGuard } from '../auth/guards/roles.guard';
import { Roles } from '../auth/decorators/roles.decorator';
import {
  ActualizarProductoDto,
  ActualizarVarianteDto,
  AjustarStockDto,
  CrearProductoDto,
  VarianteDto,
} from './dto/productos-admin.dto';

@Controller('productos/admin')
@UseGuards(JwtAuthGuard, RolesGuard)
@Roles('admin')
export class ProductosAdminController {
  constructor(private readonly productosService: ProductosService) {}

  @Get('inventario')
  listarInventario() {
    return this.productosService.listarInventario();
  }

  @Get('inventario/paginado')
  listarInventarioPaginado(
    @Query('page') page?: string,
    @Query('limit') limit?: string,
    @Query('search') search?: string,
    @Query('categoria') categoria?: string,
    @Query('estado') estado?: string,
  ) {
    return this.productosService.listarInventarioPaginado(page, limit, search, categoria, estado);
  }

  @Patch('inventario/:sku/stock')
  ajustarStock(@Param('sku') sku: string, @Body() dto: AjustarStockDto) {
    return this.productosService.ajustarStock(sku, dto.stock);
  }

  @Patch('inventario/variantes/:sku')
  actualizarVariante(
    @Param('sku') sku: string,
    @Body() dto: ActualizarVarianteDto,
  ) {
    return this.productosService.actualizarVariante(sku, dto);
  }

  @Post('inventario')
  crearProducto(@Body() dto: CrearProductoDto) {
    return this.productosService.crearProducto(dto);
  }

  @Patch('inventario/:codigoProducto')
  actualizarProducto(
    @Param('codigoProducto') codigoProducto: string,
    @Body() dto: ActualizarProductoDto,
  ) {
    return this.productosService.actualizarProducto(codigoProducto, dto);
  }

  @Post('inventario/:codigoProducto/variantes')
  agregarVariante(
    @Param('codigoProducto') codigoProducto: string,
    @Body() dto: VarianteDto,
  ) {
    return this.productosService.agregarVariante(codigoProducto, dto);
  }
}
