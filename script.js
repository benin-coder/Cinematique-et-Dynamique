const L=[
['1.1 Opérations sur les vecteurs',`Un vecteur est un segment de droite orienté.
# Coordonnées et norme
= *AB* = (xB−xA)*i* + (yB−yA)*j* + (zB−zA)*k*
= ‖*v*‖ = √(vx² + vy² + vz²)
# Somme et méthode de Fresnel
On additionne composante par composante. Graphiquement, on met les vecteurs bout à bout, puis on projette.
= OA² = (Σ OAi cos φi)² + (Σ OAi sin φi)²
= tan φ = Σ OAi sin φi / Σ OAi cos φi
@f
# Produit scalaire
= *u·v* = ‖*u‖ ‖v‖ cos(u,v*) = uxvx + uyvy + uzvz
= proj de *u* sur *v* = *u·v* / ‖*v*‖
Application : travail d’une force constante, W = *F·AB*.
# Produit vectoriel
*u∧v* est perpendiculaire à *u* et *v, le trièdre (u, **v, **u∧v*) étant direct.
= *u∧v* = (uyvz−uzvy ; uzvx−uxvz ; uxvy−uyvx)
= ‖*u∧v‖ = ‖u‖ ‖v‖ |sin(u,v*)| (aire du parallélogramme)
# Produit mixte
= *β·(u∧v*) : sa valeur absolue est le volume du parallélépipède
# Circulation et flux
= dC = *V·dM* = Vx dx + Vy dy + Vz dz
= Φ = ∬ *V·N* dS
*N* est la normale unitaire, orientée par la règle du tire-bouchon.
# Angle solide
= dΩ = dS cos α / r²
Espace entier : 4π sr. Demi-espace : 2π sr. Cône de demi-angle α₀ : 2π(1 − cos α₀).`],
['1.2 Opérateurs vectoriels',`# Gradient
= *grad* f = ∇f = ∂f/∂x *i* + ∂f/∂y *j* + ∂f/∂z *k*
Il indique le sens dans lequel f augmente. Sa circulation vaut f(B) − f(A) : elle ne dépend pas du chemin et elle est nulle sur un contour fermé.
Exemples : poids *P* = −*grad* Ep ; gravitation *F* = *grad(K m1 m2 / r) ; électrostatique **F* = *grad*(−q1 q2 / 4πε0ε r).
# Divergence
C’est le flux sortant par unité de volume (un scalaire).
= div *u* = ∂ux/∂x + ∂uy/∂y + ∂uz/∂z
= Ostrogradski : ∭ div *u* dτ = ∯ *u·dS*
# Rotationnel
Il mesure la tendance du champ à tourner. S’il est nul partout, le champ est irrotationnel et dérive d’un gradient.
= *rot v* = (∂vz/∂y−∂vy/∂z ; ∂vx/∂z−∂vz/∂x ; ∂vy/∂x−∂vx/∂y)
= Stokes : ∮ *v·dl* = ∬ *rot v·dS*
# Relations utiles
= *A·(B∧C) = **C·(A∧B) = **B·(C∧A*)
= *grad(fp) = f **grad* p + p *grad* f
= div(f*A) = **grad* f·*A* + f div *A*
= div(*A∧B) = **B·rot A* − *A·rot B*
= *rot(fA) = **grad* f∧*A* + f *rot A*
= div(*grad* f) = Δf ; div(*rot A) = 0 ; **rot(grad* f) = *0*
= *rot(rot A) = **grad(div **A) − ΔA*
= ∭ *grad* f dτ = ∯ f *dS* ; ∭ *rot A* dτ = ∯ *dS∧A*`],
['1.3 Calcul intégral',`Intégrer f, c’est trouver une fonction F dont la dérivée est f.
# De la somme à l’intégrale
On découpe l’aire sous la courbe en bandes de largeur Δx. Quand Δx devient infiniment petit, Σ devient ∫.
= S = ∫ₐᵇ f(x) dx = F(b) − F(a)
# Intégrales multiples
On intègre une variable à la fois, les autres étant traitées comme des constantes.
= ∬ f dx dy = ∫ₐᵇ dx ∫ f(x,y) dy
= ∭ f dx dy dz = ∫ dx ∫ dy ∫ f(x,y,z) dz`],
['1.4 Centre et moment d’inertie',`# Centre d’inertie
= *OG* = Σ mi *OAi* / Σ mi
= Corps continu : *OG* = ∫ *OM* dm / ∫ dm
# Moment d’inertie
= J = Σ mi ri² (kg·m²) ; Ec = ½ J ω²
= J surfacique = Σ Si ri² (m⁴) ; J = ρ h J surfacique
# Huygens
= JΔ = JG + M d²
d : distance entre l’axe Δ et l’axe parallèle passant par G.
# Rayon de giration
= J = M R²
# Aires et volumes
On découpe le corps en éléments, on écrit l’aire ou le volume d’un élément, puis on intègre.`],
['1.5 Moment d’une force et couple',`Le moment traduit l’effet de rotation d’une force : avec une clé plus longue, on desserre plus facilement un boulon.
# Par rapport à un point
= *MA(F) = **AB∧F* (B sur la droite d’action)
= MA = ± F·AB·sin θ = ± F·d
Signe positif dans le sens contraire des aiguilles d’une montre.
= Varignon : si *F* = *U* + *V, MA(F) = MA(U) + MA(V*)
# Par rapport à un axe
= Mu(*F) = **u·MA(F), A sur l’axe, **u* unitaire
# Couple
Deux forces opposées *F* et −*F* distantes de d.
= M = F(a+d) − F·a = F·d
@c
Le couple ne dépend pas du point choisi. Il reste le même si on le déplace dans des plans parallèles, si on le tourne en bloc dans son plan ou si on fait glisser les forces sur leur support.
= 50 N·m = 50 N × 1 m = 25 N × 2 m = 10 N × 5 m`],
['2.1 Cinématique en cartésiennes',`La cinématique étudie le mouvement sans s’occuper de ses causes. On choisit un repère (espace) et une origine des temps.
# Position et trajectoire
= *OM* = x(t)*i* + y(t)*j* + z(t)*k*
La trajectoire est l’ensemble des positions ; son équation s’obtient en éliminant t.
Exemple : x = v0 t et y = ½ g t² donnent y = g x² / (2 v0²).
L’abscisse curviligne s est la mesure algébrique de l’arc ΩM.
# Vitesse et accélération
= *v moy* = (*OM2* − *OM1*) / (t2 − t1)
= *v* = d*OM*/dt (tangente à la trajectoire)
= *a moy* = (*v2* − *v1) / (t2 − t1) ; **a* = d*v*/dt
# Repère de Frenet
= ds = ρ dθ ; *v* = v *Ut*
= *a* = dv/dt *Ut* + v²/ρ *Un*
*Un* est dirigé vers l’intérieur de la courbe.
# Rayon de courbure
C’est le rayon du cercle qui épouse le mieux la courbe au point considéré.
= ρ = v³ / ‖*v∧a*‖`],
['2.2 Étude de quelques mouvements',`# Rectiligne uniforme
= x = v t + x0
# Rectiligne uniformément varié
= v = a t + v0 ; x = ½ a t² + v0 t + x0
= v² − v0² = 2a (x − x0)
# Rectiligne sinusoïdal
= x = Xm sin(ωt + φ)
= v = Xm ω cos(ωt + φ) ; acc. = −ω² x
= T = 2π/ω ; N = 1/T
@s
Exemples : l’aiguille d’une machine à coudre, l’extrémité d’un ressort.
# Circulaire uniforme
= θ = ωt + θ0 ; s = Rθ ; v = Rω ; an = Rω²`],
['2.3 Coordonnées polaires',`Un point est repéré par r = OM et par l’angle φ entre l’axe polaire et *OM*.
@p
= x = r cos φ ; y = r sin φ
= *Ur* = cos φ *i* + sin φ *j* ; *Uφ* = −sin φ *i* + cos φ *j*
= d*Ur/dφ = **Uφ* ; d*Uφ/dφ = −Ur*
# Position, vitesse, accélération
= *OM* = r *Ur*
= *v* = ṙ *Ur* + r φ̇ *Uφ*
= *a* = (r̈ − r φ̇²) *Ur* + (2ṙ φ̇ + r φ̈) *Uφ*
Exemples : point sur un cercle, fourmi suivant les pistes d’un CD.`],
['2.4 Coordonnées cylindriques',`Ce sont les coordonnées polaires (r, φ) auxquelles on ajoute la cote z.
= x = r cos φ ; y = r sin φ ; z = z
= *OM* = r *Ur* + z *k*
= *v* = ṙ *Ur* + r φ̇ *Uφ* + ż *k*
= *a* = (r̈ − r φ̇²) *Ur* + (2ṙ φ̇ + r φ̈) *Uφ* + z̈ *k*
Exemples : une vis qu’on enfonce, une fourmi sur un ressort.`],
['Exercices corrigés',`? 1. *u(2,−1,2) et **v(1,2,2). Trouver **u·v, l’angle, **u∧v* et la projection de *u* sur *v*.
> *u·v* = 2 − 2 + 4 = 4. ‖*u‖ = ‖v‖ = 3, donc cos θ = 4/9 et θ ≈ 63,6°. **u∧v* = (−6 ; −2 ; 5), de norme √65 ≈ 8,06. Projection : 4/3.
? 2. Fresnel : 3 N à 0° et 4 N à 60°. Trouver la résultante.
> Rx = 3 + 4cos60° = 5 N. Ry = 4sin60° ≈ 3,46 N. R = √37 ≈ 6,08 N. tan φ = 3,46/5, donc φ ≈ 34,7°.
? 3. Calculer *grad* f en M(1,1,1) pour f = x²+y²+z², puis *grad*(1/r). En déduire la norme de la force gravitationnelle.
> *grad* f = (2x,2y,2z) = (2,2,2). ∂(1/r)/∂x = −x/r³, donc *grad(1/r) = −r/r³. Avec **F* = *grad*(K m1 m2/r), on obtient F = K m1 m2/r², force attractive.
? 4. *A* = (xy, yz, zx). Calculer div *A, **rot A* et div(*rot A*).
> div *A* = y + z + x. *rot A* = (−y ; −z ; −x). div(*rot A*) = 0, comme prévu.
? 5. Tige homogène, M = 2 kg, L = 1,5 m. Trouver J au centre, puis à une extrémité, et le rayon de giration à l’extrémité.
> dm = (M/L)dx. JG = ∫ x² dm de −L/2 à L/2 = ML²/12 = 0,375 kg·m². Huygens : J = 0,375 + 2×0,75² = 1,5 kg·m². R = √(J/M) ≈ 0,866 m.
? 6. Une force de 100 N agit au bout d’une clé de 30 cm, à 60° de la clé. Trouver le moment.
> M = F·AB·sin θ = 100 × 0,30 × sin60° ≈ 26,0 N·m.
? 7. Une voiture à 72 km/h freine avec a = −4 m/s². Trouver la durée et la distance d’arrêt.
> v0 = 20 m/s. 0 = 20 − 4t donne t = 5 s. 0 − 400 = 2(−4)d donne d = 50 m.
? 8. x = 0,05 sin(10πt + π/3) en mètres. Trouver T, N, la vitesse et l’accélération maximales, x(0).
> T = 2π/10π = 0,2 s ; N = 5 Hz. v max = 0,05×10π ≈ 1,57 m/s. acc. max = 0,05×(10π)² ≈ 49,3 m/s². x(0) = 0,05 sin60° ≈ 0,043 m.
? 9. r = 2t et φ = 3t (SI). Trouver les normes de *v* et *a* à t = 1 s.
> r = 2, ṙ = 2, φ̇ = 3, r̈ = φ̈ = 0. *v* = 2*Ur* + 6*Uφ, v = √40 ≈ 6,32 m/s. **a* = −18*Ur* + 12*Uφ*, soit ≈ 21,6 m/s².
? 10. x = 2t, y = t². Trouver ρ, at et an à t = 1 s.
> *v* = (2,2), *a* = (0,2). ‖*v∧a‖ = 4 et v = 2√2. ρ = v³/4 ≈ 5,66 m. at = **v·a*/v ≈ 1,41 m/s². an = v²/ρ ≈ 1,41 m/s².
? 11. Hélice : r = 0,5 m, φ = 4t, z = 0,3t. Trouver v et a.
> Composantes de *v* : 0 ; rφ̇ = 2 ; ż = 0,3. v = √4,09 ≈ 2,02 m/s. *a* = −rφ̇² *Ur* = −8 *Ur*, soit 8 m/s².`],
['TD n°1 corrigé : outils de maths',`# Exercice 1 : vecteurs et flux
? 1.1 Trois champs coplanaires : B1 = 4 mT (0°), B2 = 6 mT (60°), B3 = 5 mT (150°). Trouver la norme et l’inclinaison de *B* = *B1+B2+B3*.
> Bx = 4 + 6cos60° + 5cos150° = 4 + 3 − 4,330 = 2,670 mT.
> By = 0 + 6sin60° + 5sin150° = 5,196 + 2,5 = 7,696 mT.
> B = √(Bx² + By²) ≈ 8,15 mT ; tan φ = By/Bx ≈ 2,883, donc φ ≈ 70,9° (1er quadrant).
? 1.2 De A(1,−2,0) à B(4,2,3), force *F* = 2*i* − *j* + 5*k* (N). Calculer le travail, puis le moment en O, *F* étant appliquée en A.
> *AB* = (3,4,3). W = *F·AB* = 6 − 4 + 15 = 17 J.
> *M* = *OA∧F* = (−10 ; −5 ; 3) N·m ; M = √134 ≈ 11,58 N·m. Vérification : *M·F* = 0.
? 1.3 LED en O, cône de demi-angle 30°. Calculer Ω, puis dΩ pour une photodiode dS = 2 mm² à 50 cm dans l’axe.
> Ω = 2π(1 − cos30°) ≈ 0,842 sr.
> dΩ = dS cos0° / r² = 2·10⁻⁶ / 0,25 = 8·10⁻⁶ sr.
# Exercice 2 : opérateurs vectoriels
? 2.1 V = 3x²y − yz² + 4z. Trouver *E* = −*grad* V, sa valeur en M(1,2,−1), puis sa circulation de M à N(0,1,2).
> *E* = (−6xy ; z² − 3x² ; 2yz − 4).
> En M : (−12 ; −2 ; −8) V/m, soit E = √212 ≈ 14,56 V/m.
> C = V(M) − V(N) = 0 − 4 = −4 V, quel que soit le chemin.
? 2.2 *E* = (2x², 4xy, 3z). Calculer div *E* et conclure en P(1,1,1).
> div *E* = 4x + 4x + 3 = 8x + 3, soit 11 en P. Positif : charges positives, ρ = 11 ε0 ≈ 9,74·10⁻¹¹ C/m³.
? 2.3 *B* = (y², 2xy+z², 2yz). Calculer *rot B* et conclure.
> x : 2z − 2z = 0 ; y : 0 − 0 = 0 ; z : 2y − 2y = 0. Donc *rot B* = *0* : aucun courant local, *B* dérive du potentiel xy² + yz².
> Remarque : div *B* = 2x + 2y n’est pas nul, ce n’est donc pas un champ magnétique réel.
# Exercice 3 : centre et moment d’inertie
? 3.1 Masses 150 g en (2,2), 50 g en (8,3), 100 g en (5,8), en cm. Trouver G.
> xG = (300 + 400 + 500)/300 = 4 cm.
> yG = (300 + 150 + 800)/300 ≈ 4,17 cm.
? 3.2 Rotor : M = 1,2 kg, R = 4 cm, JG = ½MR², 3000 tr/min, axe décalé de d = 2 mm. Trouver Ec, JΔ et le rayon de giration.
> JG = 9,6·10⁻⁴ kg·m² ; ω = 100π rad/s ; Ec = ½ JG ω² ≈ 47,4 J.
> Huygens : JΔ = JG + Md² = 9,648·10⁻⁴ kg·m².
> k = √(JΔ/M) ≈ 2,84 cm.
# Exercice 4 : moment et couple
? 4.1 Bras AB = 0,4 m sur Ox, force 50 N à 30° appliquée en B. Trouver le moment en A par Varignon.
> *U* = 43,3 *i* et *V* = 25 *j* (N).
> *U* passe par A : moment nul. *MA* = *AB∧V* = 10 *k* N·m ; mesure algébrique +10 N·m.
? 4.2 Cadre : d = 4 cm, F = 0,25 N. Trouver le couple, puis la force pour d’ = 2 cm à couple égal.
> C = F·d = 0,01 N·m.
> F’ = C/d’ = 0,5 N.`],
['TD n°2 corrigé : polaires et cylindriques',`# Exercice 1 : tête de lecture CD/DVD
? r = 0,025 + 0,01t (m), φ = 20t (rad). Donner *OM, x et y à t = 1 s, puis les normes de **v* et *a* à t = 2 s.
> *OM* = (0,025 + 0,01t) *Ur*.
> t = 1 s : r = 0,035 m, φ = 20 rad ; x ≈ 0,0143 m, y ≈ 0,0319 m.
> vr = ṙ = 0,01 m/s ; vφ = rφ̇ = 0,5 + 0,2t. À 2 s : vφ = 0,9 m/s et v ≈ 0,900 m/s.
> r̈ = φ̈ = 0, donc *a* = −rω² *Ur* + 2v0ω *Uφ*.
> À 2 s : ar = −18 m/s² (centripète), aφ = 0,4 m/s² (Coriolis), a ≈ 18,00 m/s².
# Exercice 2 : radar et drone
? r = 100 − 4t², φ = 0,5t + 0,1t². Étudier la position à 0 et 2 s, puis la vitesse et l’accélération à 2 s.
> t = 0 : r = 100 m, φ = 0. t = 2 s : r = 84 m, φ = 1,4 rad ≈ 80,2°.
> À 2 s : ṙ = −16 ; r̈ = −8 ; φ̇ = 0,9 ; φ̈ = 0,2 (SI).
> vr = −16, vφ = 75,6 m/s ; v ≈ 77,3 m/s.
> ar = r̈ − rφ̇² = −76,04 ; aφ = 2ṙφ̇ + rφ̈ = −12 m/s² ; a ≈ 77,0 m/s².
# Exercice 3 : électron dans un solénoïde
? r = 0,02 m, φ = ωt (ω = 5·10⁶ rad/s), z = vz t (vz = 4·10⁴ m/s). Trouver *OM, **v, **a, leurs normes, **v·a* et le pas h.
> *OM* = R*Ur* + vz t *k* ; *v* = Rω *Uφ* + vz *k* ; *a* = −Rω² *Ur*.
> v = √((10⁵)² + (4·10⁴)²) ≈ 1,077·10⁵ m/s ; a = 5·10¹¹ m/s².
> *v·a* = 0 car *Ur* est perpendiculaire à *Uφ* et à *k*.
> h = vz × 2π/ω = 4·10⁴ × 2π / (5·10⁶) ≈ 0,0503 m, soit 5,03 cm.
# Exercice 4 : robot SCARA
? r = 0,4 + 0,15t², φ = (π/4)t², z = 0,8 − 0,2t³. À t = 1 s, trouver la position, la vitesse et l’accélération.
> r = 0,55 m, φ = 45°, z = 0,60 m ; x = y ≈ 0,389 m.
> ṙ = 0,3 ; r̈ = 0,3 ; φ̇ = φ̈ = π/2 ; ż = −0,6 ; z̈ = −1,2 (SI).
> *v* = 0,3 *Ur* + 0,864 *Uφ* − 0,6 *k* ; v ≈ 1,09 m/s.
> *a* = −1,06 *Ur* + 1,81 *Uφ* − 1,2 *k* ; a ≈ 2,41 m/s².`]];
const CONTACT = {
    nom: 'ZOGO Gbèvi Léonel',
    email: 'leonelzogo3@gmail.com',
    tel: '+229 01 28 63 90 09'
};

const S = (h, b) =>
    `<svg viewBox="0 0 300 160" role="img" aria-label="${h}">${b}</svg>`;

const F = {
    f: S('Somme de deux vecteurs bout à bout',
        '<path d="M30 130H280M30 130L150 100L220 30M30 130L220 30"/><text x="12" y="140">O</text><text x="152" y="118">A1</text><text x="228" y="30">A</text>'),

    c: S('Couple de forces',
        '<ellipse cx="150" cy="80" rx="120" ry="65"/><path d="M110 40V130l-6-12m6 12l6-12M210 120V20l-6 12m6-12l6 12M110 85H210"/><text x="84" y="70">−F</text><text x="220" y="40">F</text><text x="155" y="102">d</text>'),

    s: S('Sinusoïde',
        '<path d="M10 80H290M10 80Q45 0 80 80T150 80T220 80T290 80"/><text x="12" y="20">x</text><text x="280" y="100">t</text>'),

    p: S('Base polaire',
        '<path d="M40 140H270M40 140V20M40 140L170 80L235 50M170 80L140 20"/><text x="24" y="152">O</text><text x="172" y="98">M</text><text x="238" y="52">Ur</text><text x="112" y="30">Uφ</text><text x="80" y="134">φ</text>')
};

const $ = id => document.getElementById(id);

const norm = s =>
    s.toLowerCase()
     .normalize('NFD')
     .replace(/[\u0300-\u036f*]/g, '')
     .replace(/’/g, "'");

function fmt(s) {
    return s.replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>');
}

function render(t) {

    let h = '';
    let c = [];

    const end = () => {

        if (c.length) {

            h += `
                <details>
                    <summary>Voir la correction</summary>
                    ${c.join('')}
                </details>
            `;

            c = [];
        }
    };

    for (const l of t.split('\n')) {

        const k = l[0];
        const x = fmt(l.slice(2));

        if (k === '>') {

            c.push(`<p>${x}</p>`);
            continue;
        }

        end();

        if (k === '#') {

            h += `<h2>${x}</h2>`;

        } else if (k === '=') {

            h += `<div class="f">${x}</div>`;

        } else if (k === '?') {

            h += `<p><b>${x}</b></p>`;

        } else if (k === '@') {

            h += F[l[1]] || '';

        } else {

            h += `<p>${fmt(l)}</p>`;
        }
    }

    end();

    return h;
}

function contact() {

    const { nom, email, tel } = CONTACT;

    let h = `
        <article>
            <h1>Contact</h1>

            <p>
                Une question ou une erreur dans le cours ?
                Écris à <b>${nom}</b>.
            </p>
    `;

    if (email) {

        h += `
            <p>
                E-mail :
                <a href="mailto:${email}">${email}</a>
            </p>
        `;
    }

    if (tel) {

        h += `
            <p>
                Téléphone :
                <a href="tel:${tel.replace(/ /g, '')}">${tel}</a>
            </p>
        `;
    }

    return h + '</article>';
}

const HERO = `
<section class="hero">

    <h1>Comprendre le mouvement</h1>

    <p>
        Le cours, les formules et les TD corrigés
        de cinématique et dynamique, au même endroit.
    </p>

    <a class="btn" href="#l0">
        Commencer le cours
    </a>

    <svg viewBox="0 0 320 110" aria-hidden="true">

        <path
            id="traj"
            d="M10 95Q100 -30 180 60T310 30"
            stroke-dasharray="5 6"
        />

        <g class="mobile">

            <circle r="7" fill="#ffb020" stroke="none"/>

            <path
                d="M0 0H36l-8-5m8 5l-8 5"
                stroke="#ffb020"
            />

            <animateMotion
                dur="6s"
                repeatCount="indefinite"
                rotate="auto"
            >

                <mpath href="#traj"/>

            </animateMotion>

        </g>

    </svg>

</section>
`;

const card = (x, j) => {

    const n = x[0].match(/^\d\.\d/);

    return `
        <a class="card" href="#l${j}">

            <b>
                ${n ? n[0] : x[0].startsWith('TD') ? 'TD' : 'Ex'}
            </b>

            ${n ? x[0].slice(4) : x[0]}

        </a>
    `;
};

function show() {

    const p = location.hash;

    const m = p.match(/^#l(\d+)$/);

    const i = m ? +m[1] : -1;

    const r = L[i];

    if (p === '#contact') {

        $('main').innerHTML = contact();

    } else if (r) {

        $('main').innerHTML = `

            <article>

                <h1>${r[0]}</h1>

                ${render(r[1])}

            </article>

            <div class="pager">

                ${
                    i
                    ? `<a class="btn" href="#l${i - 1}">Précédent</a>`
                    : '<span></span>'
                }

                ${
                    L[i + 1]
                    ? `<a class="btn" href="#l${i + 1}">Suivant</a>`
                    : ''
                }

            </div>

        `;

    } else {

        $('main').innerHTML = `

            ${HERO}

            <h2>Les leçons</h2>

            <div class="grid">

                ${L.slice(0, 9).map(card).join('')}

            </div>

            <h2>S’exercer</h2>

            <div class="grid">

                ${L.slice(9).map((x, j) => card(x, j + 9)).join('')}

            </div>

        `;
    }

    window.scrollTo(0, 0);
}

/* BARRE DE PROGRESSION */

addEventListener('scroll', () => {

    const d = document.documentElement;

    const total = d.scrollHeight - innerHeight;

    $('bar').style.width =
        (total > 0 ? 100 * scrollY / total : 0) + '%';

});

/* THÈME */

const theme = t => {

    document.documentElement.dataset.theme = t;

};

try {

    const t = localStorage.getItem('theme');

    if (t) theme(t);

} catch (e) {}

/* BOUTON DE CHANGEMENT DE THÈME */

$('th').onclick = () => {

    const d = document.documentElement.dataset.theme;

    const sombre = d
        ? d === 'dark'
        : matchMedia('(prefers-color-scheme: dark)').matches;

    const t = sombre ? 'light' : 'dark';

    theme(t);

    try {

        localStorage.setItem('theme', t);

    } catch (e) {}

};

/* MENU DE NAVIGATION */

const link = (x, j) =>
    `<a href="#l${j}">${x[0]}</a>`;

$('nav').innerHTML = `

    <a href="#">Accueil</a>

    <details>

        <summary>Cours</summary>

        ${L.slice(0, 9).map(link).join('')}

    </details>

    <details>

        <summary>Exercices et corrections</summary>

        ${L.slice(9).map((x, j) => link(x, j + 9)).join('')}

    </details>

    <a href="#contact">Contact</a>

`;

/* OUVERTURE DU MENU */

$('m').onclick = () => {

    $('nav').classList.toggle('o');

};

/* FERMETURE DU MENU APRÈS NAVIGATION */

$('nav').onclick = e => {

    if (e.target.tagName === 'A') {

        $('q').value = '';

        $('nav').classList.remove('o');

    }

};

/* RECHERCHE */

$('q').oninput = () => {

    const q = norm($('q').value.trim());

    if (!q) {

        show();
        return;

    }

    let h = '';

    L.forEach((x, j) => {

        const hits = x[1]
            .split(/\n(?=[#?])/)
            .filter(b => norm(x[0] + b).includes(q));

        if (hits.length) {

            h += `

                <article>

                    <h1>

                        <a
                            href="#l${j}"
                            style="color:var(--a)"
                        >

                            ${x[0]}

                        </a>

                    </h1>

                    ${hits.map(render).join('')}

                </article>

            `;

        }

    });

    $('main').innerHTML = h ||

        '<article><p>Aucun résultat. Essaie un autre mot, par exemple « inertie ».</p></article>';

};

/* NAVIGATION ENTRE LES PAGES */

onhashchange = show;

/* AFFICHAGE INITIAL */

show();