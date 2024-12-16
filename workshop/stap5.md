#  Sidebar toevoegen met interacties (15 min)

## Sidebar Toevoegen

1. Voeg een "Sidebar" node toe aan de scene, deze moet aan niks verbonden worden.
2. Pas de "Title" parameter aan van de sidebar naar wat je wil.
3. Je zou nu in jouw render van de scene een Sidebar in de linkerbovenhoek moeten zien.

## Toevoegen van een Planet Size Slider

In dit voorbeeld zullen we gebruik maken van een slider om Saturnus groter of kleiner te schalen.

1. Connecteer een "Slider" node aan de Sidebar.
2. Zet de "Text" parameter naar bv. Planet Size.
3. Zet nu de "Min" op 0.5 en de "Max" op 2.

::: info
Om dit nu te linken aan de schaal van de planeet, kunnen we dit gewoon connecteren met de "Scale" connection point van de Transform nodes van de shapes, maar dit is vrij omslachtig als we werken met
grootte patch/project. De betere manier is werken met **variablen**!
:::

4. Sleep een connectie naar niks vanuit de "Result" connectie van de slider en klik vervolgen op "Create Variable". Noem deze 'planetSize'.
5. Connecteer nu een "var get" node aan de "Scale" connection van de "Transform" node van de shapes.
6. Speel nu met de slider en normaal zou de planeet groter/kleiner worden. :tada:


::: details Visuele oplossing
#### Slider toevoegen
![Cables.gl Slider toevoegen](/gifs/slider.gif)

#### Variabel aanmaken en verbinden met de Scale van de shapes
![Cables.gl Variabele aanmaken en verbinden](/gifs/variabele.gif)
:::

## Reset Button toevoegen

1. Voeg nu een "Button" node toe aan de sidebar (connecteer deze gewoon met de "Slider" node).
2. Geef dit de "Text" **RESET**.
3. Sleep nu de een connectie naar niks vanuit de "Pressed Trigger" connection en maak een nieuwe variabel aan.
4. Verbind nu een "Trigger Receive" node aan de "Trigger Reset" connection van de slider en eveneens ook aan die van de "OrbitControls" node.
5. Als je nu op de "Reset" knop klikt, dan zou de scene terug naar zijn startsituatie moeten gaan.

::: details Visuele oplossing
#### RESET Button toevoegen
![Cables.gl Resetknop toevoegen](/gifs/reset.gif)

#### Reset connecteren met OrbitControls en de Slider
![Cables.gl reset connecteren](/gifs/connectReset.gif)
:::


