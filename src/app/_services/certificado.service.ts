import { Injectable } from '@angular/core';
import { CertificadoInfo } from '../interfaces/certificado';

@Injectable({
  providedIn: 'root',
})
export class CertificadoService {

  certificados: CertificadoInfo[] = [];


  adicionarCertificado(certificado: CertificadoInfo){
    this.certificados.unshift({ ...certificado });
    localStorage.setItem('certificados', JSON.stringify(this.certificados))
  }
}
