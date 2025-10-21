# G-code Gerado vs Padrão GRBL

## Estrutura do G-code Gerado pelo Sistema (SEM SPINDLE)

```gcode
; Braille G-code para GRBL (sem spindle)
; Gerado por Braille Canvas Craft
; Data: 21/10/2025 10:30:15

; Configuração de máquina
G21 ; Unidades em milímetros
G90 ; Posicionamento absoluto
G17 ; Plano XY
G94 ; Taxa de avanço em mm/min

; Sequência de inicialização
G00 Z10 ; Movimento rápido para altura de segurança
G00 X0 Y0 ; Movimento rápido para origem

; *** Caractere 1: A ***
G00 X10.000 Y10.000 ; Posição ponto 1
G0 Z0 ; Descer
G04 P0.1 ; Espera 0.1s (dwell)
G0 Z10 ; Subir

G00 X10.000 Y12.000 ; Posição ponto 2
G0 Z0 ; Descer
G04 P0.1 ; Espera 0.1s (dwell)
G0 Z10 ; Subir

; *** Fim do programa ***
G00 Z10 ; Retornar para altura de segurança
G00 X0 Y0 ; Retornar para origem
M02 ; Fim do programa
```

## Comparação com Padrão GRBL (do FlatCAM)

### PADRÃO GRBL (com spindle) - FlatCAM:
```gcode
G21              ; Unidades em mm
G90              ; Posicionamento absoluto
G17              ; Plano XY
G94              ; Taxa em mm/min
G01 F120.00      ; Feed rate XY
M5               ; Desativa spindle
G00 Z15.0000     ; Safe Z
G00 X0 Y0        ; Home
M03              ; Liga spindle
G01 F120.00      ; Feed rate
G00 X99.8992 Y0.1008  ; Movimento
G01 Z-0.0000     ; Baixa para cortar
```

### NOSSO PADRÃO (sem spindle):
```gcode
G21              ; Unidades em mm
G90              ; Posicionamento absoluto
G17              ; Plano XY
G94              ; Taxa em mm/min
G00 Z10          ; Safe Z (sem M5, é mais rápido)
G00 X0 Y0        ; Home
G00 X10 Y10      ; Movimento
G0 Z0            ; Baixa (sem spindle)
G04 P0.1         ; Dwell
G0 Z10           ; Sobe (sem spindle)
M02              ; Fim
```

## Diferenças Principais

| Aspecto | FlatCAM (com Spindle) | Nosso Sistema (sem Spindle) |
|---------|----------------------|---------------------------|
| **Inicialização** | G21, G90, G17, G94, M5 | G21, G90, G17, G94 |
| **Safe Z** | G00 Z15.0000 | G00 Z10 |
| **Subir/Descer** | M03 (liga) / G00 Z2.0 (sobe) | G0 Z10 (sobe) / G0 Z0 (desce) |
| **Movimentação** | G01 F120 (controlado) | G00 (rápido) |
| **Fim** | Implícito | M02 (explícito) |

## Vantagens do Nosso Padrão

✅ **Sem spindle**: Funciona com máquinas CNC simples (gravador laser, fresadora básica)
✅ **Simples**: Menos comandos = menos chance de erro
✅ **Seguro**: G00 Z10 garante espaço antes de qualquer movimento lateral
✅ **Consistente**: Sempre sobe e desce na mesma altura
✅ **Compatível**: GRBL 0.9j, 1.0, 1.1 interpretam normalmente

## Comandos Z Personalizáveis

- **zDownCommand**: `G0 Z0` (pode ser customizado)
- **zUpCommand**: `G0 Z10` (pode ser customizado)
- **safetyHeight**: 5mm (padrão, usado no início e fim)


