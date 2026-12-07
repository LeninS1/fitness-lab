% calcular_angulos.m — Prototipo MATLAB de la calculadora matricial.
% Hybrid Mechanics Lab — Paso 3 del pipeline.
%
% Para qué sirve: es el corazón matemático en su forma más pequeña.
% Dadas las posiciones de tres puntos (por ejemplo, cadera, rodilla y
% tobillo, ya leídas del video y filtradas), calcula el ángulo de la
% articulación con vectores y matrices, como en Craig (2005), caps. 2 y 3:
% una matriz de rotación describe la orientación de un sistema respecto
% a otro, y una transformación homogénea junta rotación y traslación.
%
% Qué NO hace: no lee videos, no detecta puntos, no decide si un ángulo
% está bien o mal y no trae ningún ángulo ideal ni intervalo. Los
% intervalos personalizados se definen por movimiento en el Punto 6.
%
% Uso: correr el archivo en MATLAB. La parte de ejemplo usa puntos
% genéricos solo para mostrar que las funciones corren; no son datos
% reales de ningún atleta. Para usarlo con datos reales, sustituir
% p_cadera, p_rodilla y p_tobillo por las posiciones medidas.
%
% Funciones al final del archivo:
%   matriz_rotacion_z(theta)     - rotación en el plano, ángulo theta
%   transformacion_homogenea(R,p) - matriz 4x4 con rotación R y posición p
%   angulo_entre_vectores(v1, v2) - ángulo entre dos vectores, en grados
%   angulo_articular(p_prox, p_art, p_dist) - ángulo en una articulación
%       a partir de tres puntos: proximal, articulación y distal.

%% Ejemplo genérico (puntos ilustrativos, no datos reales)
% Tres puntos en el plano sagital (x horizontal, y vertical), en metros,
% solo para comprobar que las funciones corren.
p_cadera  = [0.00; 0.95; 0];
p_rodilla = [0.10; 0.50; 0];
p_tobillo = [0.05; 0.10; 0];

angulo_rodilla = angulo_articular(p_cadera, p_rodilla, p_tobillo);
fprintf('Ángulo de rodilla (ejemplo genérico): %.2f grados\n', angulo_rodilla);

% Matriz de rotación de 30 grados y su transformación homogénea.
R = matriz_rotacion_z(deg2rad(30));
T = transformacion_homogenea(R, [0.10; 0.50; 0]);
disp('Transformación homogénea (ejemplo genérico):');
disp(T);

% Comprobación: una matriz de rotación debe ser ortonormal, es decir,
% R' * R debe ser la identidad. Si no lo es, el cálculo se rompió.
disp('Comprobación R''*R (debe ser la identidad):');
disp(R' * R);

%% Funciones locales
function R = matriz_rotacion_z(theta)
    % Matriz de rotación en el plano (alrededor del eje z).
    % Entrada: theta, ángulo en radianes.
    % Salida: R, matriz 3x3 ortonormal.
    R = [cos(theta), -sin(theta), 0;
         sin(theta),  cos(theta), 0;
         0,           0,          1];
end

function T = transformacion_homogenea(R, p)
    % Junta una rotación R (3x3) y una posición p (3x1) en una matriz 4x4.
    % La última fila [0 0 0 1] es convención: hace que la multiplicación
    % de transformaciones recorra la cadena correctamente.
    T = [R, p(:); 0, 0, 0, 1];
end

function angulo = angulo_entre_vectores(v1, v2)
    % Ángulo entre dos vectores, en grados, por producto punto.
    % Si alguno de los dos vectores es cero, el ángulo no existe:
    % se devuelve NaN (sin dato), nunca un cero inventado.
    n1 = norm(v1);
    n2 = norm(v2);
    if n1 == 0 || n2 == 0
        angulo = NaN;
        return;
    end
    coseno = dot(v1, v2) / (n1 * n2);
    coseno = max(-1, min(1, coseno));  % por errores de redondeo
    angulo = rad2deg(acos(coseno));
end

function angulo = angulo_articular(p_prox, p_art, p_dist)
    % Ángulo en una articulación a partir de tres puntos:
    %   p_prox: punto proximal (por ejemplo, cadera)
    %   p_art:  la articulación (por ejemplo, rodilla)
    %   p_dist: punto distal (por ejemplo, tobillo)
    % El ángulo es el que forman los vectores articulación->proximal y
    % articulación->distal. En grados.
    v1 = p_prox(:) - p_art(:);
    v2 = p_dist(:) - p_art(:);
    angulo = angulo_entre_vectores(v1, v2);
end
