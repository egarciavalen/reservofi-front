import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Footer } from './footer';

describe('Footer', () => {
  let component: Footer;
  let fixture: ComponentFixture<Footer>;

  beforeEach(async () => {

    // Limpiar los mocks
    vi.resetAllMocks();
    
    await TestBed.configureTestingModule({
      imports: [Footer],
    }).compileComponents();

    fixture = TestBed.createComponent(Footer);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('Footer creado correctamente', () => {
    expect(component).toBeTruthy();
  });

  it('Footer muestra el contenido del primer párrafo', () => {
    //Arrange
    const compiled: HTMLElement = fixture.nativeElement;
    const pElement = compiled.querySelector('footer > p') as HTMLParagraphElement;

    // Act (no requiere hacer nada)

    // Assert
    expect(pElement.textContent).toBe('Elaborado por Efrén García Valencia.');  
  });

  it('Footer muestra el contenido del segundo párrafo', () => {
    //Arrange
    const compiled: HTMLElement = fixture.nativeElement;
    const pElement = compiled.querySelector('footer > p:nth-of-type(2)') as HTMLParagraphElement;

    // Act (no requiere hacer nada)

    // Assert
    expect(pElement.textContent).toBe('Proyecto realizado para el trabajo final de máster en la UOC en 2026.');  
  });

});
