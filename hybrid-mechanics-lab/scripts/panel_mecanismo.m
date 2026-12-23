% panel_mecanismo.m — Hybrid Mechanics Lab
% Versión que funcionó en MATLAB Online (verificada 13 Dic 2026):
% mecanismo con suelo a la izquierda, gráfica ángulos vs tiempo a la
% derecha, cursor sincronizado. Sin agregados posteriores.
%
% Uso: bbj_landmarks_rotado.csv en la carpeta actual, Run.

close all; clc;
T = readtable('bbj_landmarks_rotado.csv');
frames = unique(T.frame);
W = 720; H = 1280; fps = 29.89;

n = numel(frames);
rodilla = nan(n,1); cadera = nan(n,1); tobillo = nan(n,1);
hombro = nan(n,1); codo = nan(n,1); suelo_y = nan(n,1);
puntos = cell(n,1);
for i = 1:n
    f = frames(i);
    filas = T(T.frame==f & ~ismissing(T.x), :);
    pts = containers.Map();
    for r = 1:height(filas)
        pts(char(filas.landmark(r))) = [filas.x(r)*W, H - filas.y(r)*H];
    end
    puntos{i} = pts;
    if all(isKey(pts,{'LEFT_HIP','LEFT_KNEE','LEFT_ANKLE'}))
        rodilla(i) = angulo_articular(pts('LEFT_HIP'),pts('LEFT_KNEE'),pts('LEFT_ANKLE'));
    end
    if all(isKey(pts,{'LEFT_SHOULDER','LEFT_HIP','LEFT_KNEE'}))
        cadera(i) = angulo_articular(pts('LEFT_SHOULDER'),pts('LEFT_HIP'),pts('LEFT_KNEE'));
    end
    if all(isKey(pts,{'LEFT_KNEE','LEFT_ANKLE','LEFT_FOOT_INDEX'}))
        tobillo(i) = angulo_articular(pts('LEFT_KNEE'),pts('LEFT_ANKLE'),pts('LEFT_FOOT_INDEX'));
    end
    if all(isKey(pts,{'LEFT_ELBOW','LEFT_SHOULDER','LEFT_HIP'}))
        hombro(i) = angulo_articular(pts('LEFT_ELBOW'),pts('LEFT_SHOULDER'),pts('LEFT_HIP'));
    end
    if all(isKey(pts,{'LEFT_SHOULDER','LEFT_ELBOW','LEFT_WRIST'}))
        codo(i) = angulo_articular(pts('LEFT_SHOULDER'),pts('LEFT_ELBOW'),pts('LEFT_WRIST'));
    end
    pies = {'LEFT_HEEL','RIGHT_HEEL','LEFT_FOOT_INDEX','RIGHT_FOOT_INDEX'};
    ys = [];
    for p = 1:numel(pies)
        if isKey(pts,pies{p})
            punto_pie = pts(pies{p});
            ys(end+1) = punto_pie(2); %#ok<AGROW>
        end
    end
    if ~isempty(ys), suelo_y(i) = min(ys); end
end
suelo = prctile(suelo_y(~isnan(suelo_y)), 2);
t = frames / fps;
rodilla_f = movmean(rodilla, 7, 'omitnan');
cadera_f  = movmean(cadera, 7, 'omitnan');
tobillo_f = movmean(tobillo, 7, 'omitnan');
hombro_f  = movmean(hombro, 7, 'omitnan');
codo_f    = movmean(codo, 7, 'omitnan');

% Suavizar posiciones solo para dibujar, sin tocar los angulos
nombres_todos = {};
for i = 1:n, nombres_todos = union(nombres_todos, keys(puntos{i})); end
for j = 1:numel(nombres_todos)
    serie = nan(n,2);
    for i = 1:n
        if isKey(puntos{i}, nombres_todos{j})
            serie(i,:) = puntos{i}(nombres_todos{j});
        end
    end
    serie = movmean(serie, 5, 1, 'omitnan');
    for i = 1:n
        if isKey(puntos{i}, nombres_todos{j}) && ~any(isnan(serie(i,:)))
            puntos{i}(nombres_todos{j}) = serie(i,:);
        end
    end
end

% Inclinacion de cada eslabon vs horizontal
eslabones = {
    'Tronco',   'LEFT_HIP',      'LEFT_SHOULDER', [1 0.85 0];
    'Brazo',    'LEFT_SHOULDER', 'LEFT_ELBOW',    [0 0.9 1];
    'Antebrazo','LEFT_ELBOW',    'LEFT_WRIST',    [0.3 0.5 1];
    'Femur',    'LEFT_HIP',      'LEFT_KNEE',     [1 0.6 0];
    'Tibia',    'LEFT_KNEE',     'LEFT_ANKLE',    [1 0.25 0.25]};
ang_esl = nan(n, size(eslabones,1));
for i = 1:n
    pts = puntos{i};
    for e = 1:size(eslabones,1)
        if isKey(pts,eslabones{e,2}) && isKey(pts,eslabones{e,3})
            d = pts(eslabones{e,3}) - pts(eslabones{e,2});
            ang_esl(i,e) = atan2d(d(2), d(1));
        end
    end
end
ang_esl_f = movmean(ang_esl, 7, 1, 'omitnan');

conexiones = {
    'LEFT_EYE','LEFT_EAR',       [0 1 0.5]; 'RIGHT_EYE','RIGHT_EAR',     [0 1 0.5];
    'LEFT_EAR','LEFT_SHOULDER',  [0 1 0.5]; 'RIGHT_EAR','RIGHT_SHOULDER',[0 1 0.5];
    'LEFT_SHOULDER','RIGHT_SHOULDER',[1 0.85 0];
    'LEFT_SHOULDER','LEFT_ELBOW',   [0 0.9 1]; 'LEFT_ELBOW','LEFT_WRIST',   [0.3 0.5 1];
    'RIGHT_SHOULDER','RIGHT_ELBOW', [0 0.9 1]; 'RIGHT_ELBOW','RIGHT_WRIST', [0.3 0.5 1];
    'LEFT_WRIST','LEFT_INDEX',      [0.3 0.5 1]; 'LEFT_WRIST','LEFT_THUMB',[0.3 0.5 1];
    'RIGHT_WRIST','RIGHT_INDEX',    [0.3 0.5 1]; 'RIGHT_WRIST','RIGHT_THUMB',[0.3 0.5 1];
    'LEFT_SHOULDER','LEFT_HIP',     [1 0.85 0]; 'RIGHT_SHOULDER','RIGHT_HIP',[1 0.85 0];
    'LEFT_HIP','RIGHT_HIP',         [1 0.85 0];
    'LEFT_HIP','LEFT_KNEE',         [1 0.6 0];  'LEFT_KNEE','LEFT_ANKLE',    [1 0.25 0.25];
    'RIGHT_HIP','RIGHT_KNEE',       [1 0.6 0];  'RIGHT_KNEE','RIGHT_ANKLE',  [1 0.25 0.25];
    'LEFT_ANKLE','LEFT_HEEL',       [1 0 1];    'LEFT_HEEL','LEFT_FOOT_INDEX',[1 0 1];
    'LEFT_ANKLE','LEFT_FOOT_INDEX', [1 0 1];
    'RIGHT_ANKLE','RIGHT_HEEL',     [1 0 1];    'RIGHT_HEEL','RIGHT_FOOT_INDEX',[1 0 1];
    'RIGHT_ANKLE','RIGHT_FOOT_INDEX',[1 0 1]};

fig = figure('Name','Hybrid Mechanics Lab — Panel de mecanismo', ...
    'Color',[0.04 0.05 0.07],'Position',[60 60 1400 900]);
sgtitle(fig,'HYBRID MECHANICS LAB','Color','w','FontSize',15,'FontWeight','bold');
ax1 = subplot(4,5,[1 2 6 7 11 12]); hold(ax1,'on');
set(ax1,'Color',[0.04 0.05 0.07],'XColor','w','YColor','w','FontName','Helvetica');
% Zoom al atleta: limites desde los puntos reales, no todo el cuadro
todos_xy = [];
for i = 1:n
    vv = values(puntos{i}); todos_xy = [todos_xy; vertcat(vv{:})]; %#ok<AGROW>
end
xmin = max(0, min(todos_xy(:,1))-90); xmax = min(W, max(todos_xy(:,1))+90);
ymin = max(0, suelo-70); ymax = min(H, max(todos_xy(:,2))+190);
axis(ax1,[xmin xmax ymin ymax]); axis(ax1,'equal'); axis(ax1,'off');
title(ax1,'Mecanismo — Burpee Broad Jump','Color','w','FontSize',12,'FontWeight','bold');

ax2 = subplot(4,5,[3 4 5 8 9 10]); hold(ax2,'on');
set(ax2,'Color',[0.07 0.09 0.12],'XColor',[0.8 0.85 0.9],'YColor',[0.8 0.85 0.9], ...
    'GridColor',[0.35 0.4 0.5],'GridAlpha',0.35,'FontName','Helvetica','FontSize',10, ...
    'Box','on','LineWidth',0.8);
for e = 1:size(eslabones,1)
    plot(ax2,t,ang_esl_f(:,e),'Color',eslabones{e,4},'LineWidth',1.7, ...
        'DisplayName',eslabones{e,1});
end
xlabel(ax2,'Tiempo (s)','Color','w'); ylabel(ax2,'Inclinación (grados)','Color','w');
title(ax2,'Todos los eslabones — inclinación vs tiempo','Color','w','FontSize',12,'FontWeight','bold'); grid(ax2,'on');
legend(ax2,'TextColor','w','Color',[0.07 0.09 0.12],'EdgeColor',[0.35 0.4 0.5],'Location','best','FontSize',10);
ylim(ax2,[-180 180]); yticks(ax2,-180:30:180);
ax2.YAxis.MinorTickValues = -180:10:180; ax2.YMinorGrid = 'on';
ax2.MinorGridColor = [0.35 0.4 0.5]; ax2.MinorGridAlpha = 0.18;
cursor = xline(ax2,0,'w','LineWidth',1.2,'HandleVisibility','off');
punto_esl = gobjects(1,size(eslabones,1));
for e = 1:size(eslabones,1)
    punto_esl(e) = plot(ax2,0,0,'o','MarkerFaceColor',eslabones{e,4}, ...
        'MarkerEdgeColor','k','HandleVisibility','off');
end

% Fila inferior de la misma ventana: grafica propia por eslabon
cursor_esl = gobjects(1, size(eslabones,1));
for e = 1:size(eslabones,1)
    axe = subplot(4,5,15+e); hold(axe,'on');
    set(axe,'Color',[0.07 0.09 0.12],'XColor',[0.8 0.85 0.9],'YColor',[0.8 0.85 0.9], ...
        'GridColor',[0.35 0.4 0.5],'GridAlpha',0.35,'FontName','Helvetica','FontSize',9,'Box','on');
    plot(axe,t,ang_esl_f(:,e),'Color',eslabones{e,4},'LineWidth',1.8);
    title(axe,eslabones{e,1},'Color',eslabones{e,4},'FontSize',11,'FontWeight','bold'); grid(axe,'on');
    xlabel(axe,'t (s)','Color','w'); ylabel(axe,'grados','Color','w');
    ylim(axe,[-180 180]); yticks(axe,-180:60:180);
    axe.YAxis.MinorTickValues = -180:10:180; axe.YMinorGrid = 'on';
    axe.MinorGridColor = [0.35 0.4 0.5]; axe.MinorGridAlpha = 0.18;
    cursor_esl(e) = xline(axe,0,'w','LineWidth',1);
end

guardar_video = false; % true: panel_bbj.avi calidad 100, corrida lenta
if guardar_video
    vw = VideoWriter('panel_bbj','Motion JPEG AVI');
    vw.FrameRate = fps/2; vw.Quality = 100; open(vw);
end
try
% === 1. Velocidad y aceleracion angular (derivada de serie filtrada) ===
dt = median(diff(t));
vel_esl = gradient(ang_esl_f, dt);       % grados/s por eslabon
ace_esl = gradient(vel_esl, dt);         % grados/s^2
vel_rod = gradient(rodilla_f, dt); ace_rod = gradient(vel_rod, dt);
vel_cad = gradient(cadera_f, dt);  ace_cad = gradient(vel_cad, dt);
fprintf('\n--- Velocidad angular pico (grados/s) ---\n');
for e = 1:size(eslabones,1)
    fprintf('%-10s vel %6.0f   ace %7.0f\n', eslabones{e,1}, ...
        max(abs(vel_esl(:,e)),[],'omitnan'), max(abs(ace_esl(:,e)),[],'omitnan'));
end
fprintf('Rodilla    vel %6.0f   ace %7.0f\n', max(abs(vel_rod),[],'omitnan'), max(abs(ace_rod),[],'omitnan'));
fprintf('Cadera     vel %6.0f   ace %7.0f\n', max(abs(vel_cad),[],'omitnan'), max(abs(ace_cad),[],'omitnan'));

% === 2. Segmentacion de reps por flexion de cadera ===
% Rep = valle de cadera (fondo) entre dos extensiones. Fases: bajada/fondo/subida.
senal = -cadera_f; % picos = maxima flexion, deteccion manual sin toolbox
locs = [];
for i = 3:n-2
    if ~isnan(senal(i)) && senal(i) > senal(i-1) && senal(i) >= senal(i+1) ...
            && senal(i) > -90
        if isempty(locs) || (i - locs(end)) > round(fps*0.8)
            locs(end+1) = i; %#ok<AGROW>
        elseif senal(i) > senal(locs(end))
            locs(end) = i;
        end
    end
end
fprintf('\n--- Reps detectadas: %d ---\n', numel(locs));
for r = 1:numel(locs)
    i0 = max(1, locs(r)-round(fps)); i1 = min(n, locs(r)+round(fps));
    rom_rod = max(rodilla_f(i0:i1),[],'omitnan') - min(rodilla_f(i0:i1),[],'omitnan');
    rom_cad = max(cadera_f(i0:i1),[],'omitnan') - min(cadera_f(i0:i1),[],'omitnan');
    vel_pico = max(abs(vel_rod(i0:i1)),[],'omitnan');
    fprintf('Rep %d  fondo t=%.2fs  ROM rodilla %.0f  ROM cadera %.0f  vel pico %.0f grados/s\n', ...
        r, t(locs(r)), rom_rod, rom_cad, vel_pico);
end

% === 3. Centro de masa estimado (sistema COMPLETO de Leva 1996, Tabla 4, hombre) ===
% Corregido 21 Dic 2026: antes mezclaba masas de Leva con posiciones COM
% tipo Winter/Dempster (0.436/0.430/0.433/0.429) y omitia manos (98.78%).
% Ahora masas Y COM de Leva hombre, manos incluidas: suma 100.00%.
% Limites: poblacion joven caucasica (100 H); landmarks de video
% (hombro/cadera) aproximan los centros articulares de Leva, declarado.
% Corregido 23 Dic 2026: pie de TALON a punta y mano hasta el nudillo (MET3,
% 79.00%), que son los extremos de la Tabla 4; antes iban desde el tobillo y
% hasta la punta del dedo. Cabeza sobre la linea del tronco, 0.4058 veces su
% largo por encima del hombro (CERV sobre MIDS + CM sobre CERV); antes quedaba
% a la altura de los hombros. Tronco repartido mitad/mitad hombro-cadera. Tronco: extremos de Leva hombros-caderas. No mezclar
% con Winter/Dempster. Segmento: proximal, distal, %masa, COM desde proximal
segmentos_com = {
    'LEFT_SHOULDER','LEFT_HIP',       3.47, -0.4058; % cabeza, mitad por lado
    'RIGHT_SHOULDER','RIGHT_HIP',     3.47, -0.4058;
    'LEFT_SHOULDER','LEFT_HIP',      21.73, 0.4310; % tronco mitad izq (de Leva MIDS-MIDH)
    'RIGHT_SHOULDER','RIGHT_HIP',    21.73, 0.4310;
    'LEFT_SHOULDER','LEFT_ELBOW',     2.71, 0.5772;
    'RIGHT_SHOULDER','RIGHT_ELBOW',   2.71, 0.5772;
    'LEFT_ELBOW','LEFT_WRIST',        1.62, 0.4574;
    'RIGHT_ELBOW','RIGHT_WRIST',      1.62, 0.4574;
    'LEFT_WRIST','LEFT_INDEX',        0.61, 0.7900; % mano muneca-nudillo (MET3)
    'RIGHT_WRIST','RIGHT_INDEX',      0.61, 0.7900;
    'LEFT_HIP','LEFT_KNEE',          14.16, 0.4095;
    'RIGHT_HIP','RIGHT_KNEE',        14.16, 0.4095;
    'LEFT_KNEE','LEFT_ANKLE',         4.33, 0.4459;
    'RIGHT_KNEE','RIGHT_ANKLE',       4.33, 0.4459;
    'LEFT_HEEL','LEFT_FOOT_INDEX',    1.37, 0.4415;
    'RIGHT_HEEL','RIGHT_FOOT_INDEX',  1.37, 0.4415};
com = nan(n,2);
for i = 1:n
    pts = puntos{i}; suma = [0 0]; masa = 0;
    for sg = 1:size(segmentos_com,1)
        a = segmentos_com{sg,1}; b = segmentos_com{sg,2};
        if isKey(pts,a) && isKey(pts,b)
            pc = pts(a) + segmentos_com{sg,4}*(pts(b)-pts(a));
            suma = suma + segmentos_com{sg,3}*pc;
            masa = masa + segmentos_com{sg,3};
        end
    end
    if masa > 60, com(i,:) = suma/masa; end % sin masa suficiente = sin dato
end
fprintf('\nCOM: recorrido horizontal %.0f px, vertical %.0f px (sin calibrar)\n', ...
    max(com(:,1),[],'omitnan')-min(com(:,1),[],'omitnan'), ...
    max(com(:,2),[],'omitnan')-min(com(:,2),[],'omitnan'));

% === 4. Simetria izquierda/derecha ===
rodilla_der = nan(n,1); cadera_der = nan(n,1);
for i = 1:n
    pts = puntos{i};
    if all(isKey(pts,{'RIGHT_HIP','RIGHT_KNEE','RIGHT_ANKLE'}))
        rodilla_der(i) = angulo_articular(pts('RIGHT_HIP'),pts('RIGHT_KNEE'),pts('RIGHT_ANKLE'));
    end
    if all(isKey(pts,{'RIGHT_SHOULDER','RIGHT_HIP','RIGHT_KNEE'}))
        cadera_der(i) = angulo_articular(pts('RIGHT_SHOULDER'),pts('RIGHT_HIP'),pts('RIGHT_KNEE'));
    end
end
dif_rod = abs(rodilla - rodilla_der); dif_cad = abs(cadera - cadera_der);
fprintf('Simetria rodilla: diferencia media %.1f grados en %d cuadros con ambos lados\n', ...
    mean(dif_rod,'omitnan'), sum(~isnan(dif_rod)));
fprintf('Simetria cadera:  diferencia media %.1f grados en %d cuadros con ambos lados\n', ...
    mean(dif_cad,'omitnan'), sum(~isnan(dif_cad)));

for r = 1:numel(locs)
    xline(ax2,t(locs(r)),':','Color',[0.9 0.9 0.9],'LineWidth',1, ...
        'HandleVisibility','off');
end
catch err
    fprintf('Resumen HML no calculado: %s\n', err.message);
    if ~exist('com','var'), com = nan(n,2); end
    if ~exist('locs','var'), locs = []; end
end
gif = 'panel_bbj.gif';
for i = 1:2:n
    pts = puntos{i};
    cla(ax1);
    plot(ax1,[xmin xmax],[suelo suelo],'Color',[0.7 0.7 0.7],'LineWidth',2.5);
    for x = xmin:60:xmax
        plot(ax1,[x x-25],[suelo suelo-28],'Color',[0.45 0.45 0.45],'LineWidth',1.2);
    end
    for c = 1:size(conexiones,1)
        a = conexiones{c,1}; b = conexiones{c,2};
        if isKey(pts,a) && isKey(pts,b)
            pa = pts(a); pb = pts(b);
            plot(ax1,[pa(1) pb(1)],[pa(2) pb(2)],'-','Color',conexiones{c,3},'LineWidth',3.5);
        end
    end
    % Cabeza estandarizada HML: circulo blanco con sonrisa, rota con
    % el tronco. Sin landmarks faciales estimados del video.
    if all(isKey(pts,{'LEFT_SHOULDER','RIGHT_SHOULDER','LEFT_HIP','RIGHT_HIP'}))
        hombro_i = pts('LEFT_SHOULDER'); hombro_d = pts('RIGHT_SHOULDER');
        cadera_i = pts('LEFT_HIP');      cadera_d = pts('RIGHT_HIP');
        cuello = (hombro_i + hombro_d)/2;
        pelvis = (cadera_i + cadera_d)/2;
        eje = cuello - pelvis; eje = eje/norm(eje);      % direccion del tronco
        perp = [-eje(2), eje(1)];                        % perpendicular
        radio = max(28, 0.65*norm(hombro_i-hombro_d));
        centro = cuello + eje*(radio*1.25);
        plot(ax1,[cuello(1) centro(1)-eje(1)*radio], ...
                 [cuello(2) centro(2)-eje(2)*radio], ...
            '-','Color','w','LineWidth',3.5);
        th = linspace(0,2*pi,80);
        plot(ax1,centro(1)+radio*cos(th),centro(2)+radio*sin(th), ...
            '-','Color','w','LineWidth',3);
        for lado = [-1 1]
            ojo = centro + perp*(lado*radio*0.35) + eje*(radio*0.2);
            plot(ax1,ojo(1),ojo(2),'o','MarkerFaceColor','w', ...
                'MarkerEdgeColor','w','MarkerSize',4);
        end
        ths = linspace(0,pi,40);
        sonrisa = centro - eje*(radio*0.05) + ...
            (perp'* (radio*0.5*cos(ths)) - eje'*(radio*0.45*sin(ths)))';
        plot(ax1,sonrisa(:,1),sonrisa(:,2),'-','Color','w','LineWidth',2.5);
    end
    grupos = {
        {'LEFT_SHOULDER','RIGHT_SHOULDER'}, [1 0.85 0];
        {'LEFT_ELBOW','RIGHT_ELBOW'}, [0 0.9 1];
        {'LEFT_WRIST','RIGHT_WRIST','LEFT_INDEX','RIGHT_INDEX','LEFT_THUMB','RIGHT_THUMB'}, [0.3 0.5 1];
        {'LEFT_HIP','RIGHT_HIP'}, [1 0.6 0];
        {'LEFT_KNEE','RIGHT_KNEE'}, [1 0.25 0.25];
        {'LEFT_ANKLE','RIGHT_ANKLE','LEFT_HEEL','RIGHT_HEEL','LEFT_FOOT_INDEX','RIGHT_FOOT_INDEX'}, [1 0 1]};
    for g = 1:size(grupos,1)
        for q = 1:numel(grupos{g,1})
            if isKey(pts, grupos{g,1}{q})
                pp = pts(grupos{g,1}{q});
                plot(ax1,pp(1),pp(2),'o','MarkerFaceColor',grupos{g,2}, ...
                    'MarkerEdgeColor','w','MarkerSize',4,'LineWidth',0.8);
            end
        end
    end
    text(ax1,xmin+10,ymax-35,sprintf('t = %.2f s    Rodilla %.0f°    Cadera %.0f°', ...
        t(i), rodilla_f(i), cadera_f(i)),'Color','w','FontSize',12,'FontWeight','bold', ...
        'BackgroundColor',[0.07 0.09 0.12],'EdgeColor',[0.35 0.4 0.5],'Margin',6);
    cursor.Value = t(i);
    for e = 1:size(eslabones,1)
        punto_esl(e).XData = t(i); punto_esl(e).YData = ang_esl_f(i,e);
    end
    for e = 1:size(eslabones,1), cursor_esl(e).Value = t(i); end
    drawnow; pause(0.01);
    if guardar_video && mod(i,2)==1, writeVideo(vw, getframe(fig)); end
    if mod(i,2)==1
        img = frame2im(getframe(fig));
        [ind,map] = rgb2ind(img,256);
        if i==1
            imwrite(ind,map,gif,'gif','LoopCount',inf,'DelayTime',2/fps);
        else
            imwrite(ind,map,gif,'gif','WriteMode','append','DelayTime',2/fps);
        end
    end
end
if guardar_video, close(vw); fprintf('Video guardado: panel_bbj.avi\n'); end
fprintf('Panel terminado. GIF guardado como %s\n', gif);

function angulo = angulo_articular(p_prox, p_art, p_dist)
    v1 = p_prox - p_art; v2 = p_dist - p_art;
    angulo = acosd(max(-1, min(1, dot(v1,v2)/(norm(v1)*norm(v2)))));
end
