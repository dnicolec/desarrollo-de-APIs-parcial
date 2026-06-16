import { IsString, IsNumber, IsNotEmpty } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CreateServiceDto {
  @ApiProperty({ example: 'Desarrollo de landing page' })
  @IsString()
  @IsNotEmpty()
  title!: string;

  @ApiProperty({ example: 'Desarrollo' })
  @IsString()
  @IsNotEmpty()
  category!: string;

  @ApiProperty({ example: 'Incluye diseño responsive y formulario de contacto' })
  @IsString()
  @IsNotEmpty()
  description!: string;

  @ApiProperty({ example: 300 })
  @IsNumber()
  @IsNotEmpty()
  price!: number;
}
