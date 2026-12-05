import {
  Controller,
  Get,
  Param,
  Query,
  BadRequestException,
} from '@nestjs/common';
import { CanchasService } from './canchas.service.js';

@Controller('canchas')
export class CanchasController {
  constructor(private readonly canchasService: CanchasService) {}

  /**
   * Metodo: GET
   * Ruta: /canchas
   * Descripcion: Lista todas las canchas o las filtra por deporte.
   * Respuestas: 200 OK.
   */
  @Get()
  findAll(@Query('deporte') deporte?: string) {
    return this.canchasService.findAll(deporte);
  }

  /**
   * Metodo: GET
   * Ruta: /canchas/:id
   * Descripcion: Consulta una cancha por su identificador.
   * Respuestas: 200 OK, 400 Bad Request, 404 Not Found.
   */
  @Get(':id')
  findOne(@Param('id') id: string) {
    if (!/^\d+$/.test(id)) {
      throw new BadRequestException('El ID debe ser numérico');
    }

    return this.canchasService.findOne(Number(id));
  }
}
