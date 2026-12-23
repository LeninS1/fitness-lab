function T = calcular_cinetica(csvLandmarks, masaKg, escala, lado)
%CALCULAR_CINETICA Cinética HML estimada por dinámica inversa 2D.
% Espejo MATLAB de calcular_cinetica.py: mismos supuestos declarados
% en GLOSARIO-CINETICA-HML.md. Todo resultado es estimado.
%   T = calcular_cinetica('landmarks.csv', 88.3, 2.2, 'izquierdo')
% escala: metros que cubre el alto completo del cuadro (23 Dic 2026).
% El CSV debe traer ancho_px y alto_px (leer_video.py ya los escribe).
% La validación numérica Python contra MATLAB se hace cuadro a
% cuadro sobre el mismo CSV, como se validó la cinemática (126.9°).
    if nargin < 4, lado = 'izquierdo'; end
    py = fullfile(fileparts(mfilename('fullpath')), 'calcular_cinetica.py');
    salida = [tempname '.csv'];
    cmd = sprintf('python3 "%s" "%s" --masa %g --escala %g --lado %s --salida "%s"', ...
        py, csvLandmarks, masaKg, escala, lado, salida);
    [estado, txt] = system(cmd);
    assert(estado == 0, 'calcular_cinetica.py falló: %s', txt);
    T = readtable(salida);
    figure('Color', 'k');
    plot(T.tiempo_s, T.momento_cadera_nm, 'LineWidth', 1.4); hold on;
    plot(T.tiempo_s, T.momento_rodilla_nm, 'LineWidth', 1.4);
    plot(T.tiempo_s, T.momento_tobillo_nm, 'LineWidth', 1.4);
    grid on; xlabel('Tiempo (s)'); ylabel('Momento neto estimado (N·m)');
    legend('Cadera', 'Rodilla', 'Tobillo', 'TextColor', 'w');
    title('Momentos articulares estimados HML', 'Color', 'w');
    set(gca, 'Color', 'k', 'XColor', 'w', 'YColor', 'w');
end
