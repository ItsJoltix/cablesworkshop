# De ring van Saturnus toevoegen (10 min)

## Torus toevoegen

1. Voeg nog een "Transform" node toe aan de "OrbitControls".
2. Voeg hieraan een "Torus" node toe. 
3. Verander de "RotX" parameter van de Transform naar 90°.
4. Verander de "InnerRadius" parameter van de torus aan naar 0.02 en de "OuterRadius" naar 0.6.


::: details Visuele oplossing
![Cables.gl Torus toevoegen](/gifs/torus.gif)
:::

## Overerving van textures

In plaats van nog eens een "PhongMaterial" node toe te voegen en een "Texture" node, kunnen we gebruik maken van overerving.

1. Om dit te doen, verplaats de "PhongMaterial" naar voor de "OrbitControls" node van de "Sphere". 
2. Nu zou jouw "Torus" ook de texture van Saturnus hebben.

::: tip
Schudden met een node, disconnecteert deze van al zijn connecties.
:::

::: details Visuele oplossing
![Cables.gl overerving van textures](/gifs/overerving.gif)
:::

## Animatie toevoegen aan de Torus

1. Voeg een "Timer" node toe aan de Transform node (connect dit aan het "rotZ" connectiepunt).
2. In de timer kan je zelf een snelheid kiezen voor de rotatie van de Torus.
3. Eenmaal je dit gedaan hebt, heb je Saturnus nagemaakt! :tada:

::: tip
Kopieer gewoon de "Timer" node van de Transform voor de Sphere of verbind die Timer node met de rotZ van de Transform voor de Torus (dit is eigen preferentie).
:::

