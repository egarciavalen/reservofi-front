import { FormatDatePipe } from "./format-date.pipe";


describe('FormatDatePipe', () => {

  let pipe: FormatDatePipe;

  beforeEach(() => {
    pipe = new FormatDatePipe();
  });

  it('Pipe creado correctamente', () => {
    expect(pipe).toBeTruthy();
  });

  it('A través de una fecha formatea los valores correctamente', () => {

    // Arrange
    const dateValue = '2026-11-19 15:55:55'
    const date = new Date(dateValue);

    // Act
    const labelDate = pipe.transform(date);

    // Assert
    expect(labelDate).toBe('19/11/2026 15:55');
  });


  it('A través de una fecha con horas y minutos a 0 formatea los valores correctamente', () => {

    // Arrange
    const dateValue = '2026-11-19 0:0:0'
    const date = new Date(dateValue);

    // Act
    const labelDate = pipe.transform(date);

    // Assert
    expect(labelDate).toBe('19/11/2026 00:00');
  });

});
