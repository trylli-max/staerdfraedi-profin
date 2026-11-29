/* Formúlublað FG (© Fjölbrautaskólinn í Garðabæ, gjört 2017), uppskrifað á rafrænt form.
   Þrír dálkar. Hver hluti: { h: fyrirsögn, rows: [formúla | [formúla, formúla, ...]] }
   Röð sem er listi birtir formúlurnar hlið við hlið í sömu línu. */
(function () {
  var r = String.raw;
  window.FORMULAS = [
    [
      { h: 'Rétthyrndur þríhyrningur', rows: [[r`\cos v=\frac{\text{Aðl}}{\text{Lang}}`, r`\sin v=\frac{\text{Mótl}}{\text{Lang}}`, r`\tan v=\frac{\text{Mótl}}{\text{Aðl}}`]] },
      { h: 'Jafna beinnar línu', rows: [[r`y=hx+k`, r`y-y_1=h(x-x_1)`]] },
      { h: 'Fjarlægðarformúla', rows: [r`d=\sqrt{(x_2-x_1)^2+(y_2-y_1)^2}`] },
      { h: 'Hallatala línu', rows: [r`h=\frac{\Delta y}{\Delta x}=\frac{y_2-y_1}{x_2-x_1}`] },
      { h: 'Miðpunktur striks', rows: [r`M=\left(\frac{x_1+x_2}{2},\,\frac{y_1+y_2}{2}\right)`] },
      { h: 'Lausnaformúla', rows: [r`x=\frac{-b\pm\sqrt{b^2-4ac}}{2a}`] },
      { h: 'Samhverfuás', rows: [r`x=\frac{-b}{2a}`] },
      { h: 'Kósínusregla', rows: [r`c^2=a^2+b^2-2ab\cos C`] },
      { h: 'Sínusregla', rows: [r`\frac{\sin A}{a}=\frac{\sin B}{b}=\frac{\sin C}{c}`] },
      { h: 'Flatarmálsregla', rows: [r`F=\frac{ab\sin C}{2}`] }
    ],
    [
      { h: 'Lograr', rows: [[r`\lg(AB)=\lg A+\lg B`, r`\lg\!\left(\frac{A}{B}\right)=\lg A-\lg B`], r`\lg A^{y}=y\lg A`] },
      { h: 'Hornaföll', rows: [
        r`\sin(u\pm v)=\sin u\cdot\cos v\pm\cos u\cdot\sin v`,
        r`\cos(u\pm v)=\cos u\cdot\cos v\mp\sin u\cdot\sin v`,
        r`\sin 2u=2\sin u\cdot\cos u`,
        r`\cos 2u=\cos^2u-\sin^2u`,
        r`1=\cos^2u+\sin^2u`,
        r`\tan u=\frac{\sin u}{\cos u}`] },
      { h: 'Vigrar', rows: [r`\vec u\cdot\vec v=|\vec u|\cdot|\vec v|\cdot\cos(\vec u,\vec v)`] },
      { h: 'Afleiður', rows: [
        r`f'(x)=\lim_{h\to0}\frac{f(x+h)-f(x)}{h}=\lim_{x\to x_0}\frac{f(x)-f(x_0)}{x-x_0}`,
        r`(f\cdot g)'=f'\cdot g+f\cdot g'`,
        r`\left(\frac{f}{g}\right)'=\frac{f'\cdot g-f\cdot g'}{g^2}`] },
      { h: 'Keðjuregla', rows: [r`\bigl(f(g(x))\bigr)'=f'(g(x))\cdot g'(x)`] },
      { h: 'Runur og raðir', rows: [
        [r`a_n=a_1+(n-1)d`, r`s_n=\frac{n(a_1+a_n)}{2}`],
        [r`a_n=a_1\cdot k^{n-1}`, r`s_n=\frac{a_1(k^n-1)}{k-1}`],
        r`s=\frac{a_1}{1-k}`] }
    ],
    [
      { h: 'Hlutheildun', rows: [r`\int f(x)g(x)\,dx=f(x)G(x)-\int f'(x)G(x)\,dx`] },
      { h: 'Rúmmál', rows: [
        r`V_x=\pi\int_a^b\bigl(f(x)\bigr)^2dx`,
        r`V_x=\pi\int_a^b\Bigl(\bigl(f(x)\bigr)^2-\bigl(g(x)\bigr)^2\Bigr)dx`,
        r`V_{y=k}=\pi\int_a^b\bigl(f(x)-k\bigr)^2dx`,
        r`V_y=2\pi\int_a^b x\,|f(x)|\,dx`,
        r`V_y=2\pi\int_a^b x\,\bigl|f(x)-g(x)\bigr|\,dx`,
        r`V_{x=k}=2\pi\int_a^b (x-k)\bigl|f(x)-g(x)\bigr|\,dx\qquad\text{ef }k\le a<b`] },
      { h: 'Bogalengd', rows: [r`s=\int_a^b\sqrt{1+\bigl(f'(x)\bigr)^2}\,dx`] },
      { h: 'Yfirborðsflatarmál', rows: [
        r`Y_x=2\pi\int_a^b\bigl|f(x)\bigr|\sqrt{1+\bigl(f'(x)\bigr)^2}\,dx`,
        r`Y_y=2\pi\int_a^b|x|\sqrt{1+\bigl(f'(x)\bigr)^2}\,dx`] },
      { h: 'Tvinntölur', rows: [
        r`P(z)=\bigl(z^2-2\,\mathrm{Re}(w)\cdot z+|w|^2\bigr)\cdot Q(z)`,
        r`e^{ix}=\cos x+i\sin x`] },
      { h: 'Deildajöfnur', rows: [
        r`y=k_1e^{n_1x}+k_2e^{n_2x}`,
        r`y=e^{px}\bigl(k_1\cos(qx)+k_2\sin(qx)\bigr)`,
        r`y=e^{nx}(k_1x+k_2)`] }
    ]
  ];
})();
