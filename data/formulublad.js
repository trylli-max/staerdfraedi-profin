/* Formúlublað byggt á formúlublaði FG (© Fjölbrautaskólinn í Garðabæ, gjört 2017), stytt og uppskrifað á rafrænt form.
   Listi af dálkum. Hver hluti: { h: fyrirsögn, rows: [formúla | [formúla, formúla, ...]] }
   Röð sem er listi birtir formúlurnar hlið við hlið í sömu línu. */
(function () {
  var r = String.raw;
  window.FORMULAS = [
    [
      { h: 'Jafna beinnar línu', rows: [[r`y=hx+k`, r`y-y_1=h(x-x_1)`]] },
      { h: 'Fjarlægðarformúla', rows: [r`d=\sqrt{(x_2-x_1)^2+(y_2-y_1)^2}`] },
      { h: 'Hallatala línu', rows: [r`h=\frac{\Delta y}{\Delta x}=\frac{y_2-y_1}{x_2-x_1}`] },
      { h: 'Lausnaformúla', rows: [r`x=\frac{-b\pm\sqrt{b^2-4ac}}{2a}`] },
      { h: 'Samhverfuás', rows: [r`x=\frac{-b}{2a}`] }
    ]
  ];
})();
