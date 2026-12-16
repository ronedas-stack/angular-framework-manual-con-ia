import { Directive, HostAttributeToken, inject } from '@angular/core';

/** Los enlaces a otras webs se abren en otra pestaña, de forma segura */
@Directive({
  selector: 'a[href]',
  host: {
    '[attr.target]': 'externo ? "_blank" : null',
    '[attr.rel]': 'externo ? "noopener noreferrer" : null'
  }
})
export class EnlaceExterno {
  private readonly href = inject(new HostAttributeToken('href'), { optional: true });
  protected readonly externo = /^https?:\/\//.test(this.href ?? '');
}
