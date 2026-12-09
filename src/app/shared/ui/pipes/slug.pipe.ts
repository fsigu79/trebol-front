import { Pipe, PipeTransform } from '@angular/core';
import { slugify } from '../../utils/slugify';

/** Uso en plantillas: [id]="'best-sellers-card-' + (product.name | slug)" */
@Pipe({ name: 'slug' })
export class SlugPipe implements PipeTransform {
  transform(value: string): string {
    return slugify(value);
  }
}
