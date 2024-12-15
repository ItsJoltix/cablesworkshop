# Basis Planeet maken met animatie (15 min)

## Sphere toevoegen

1. Voeg een "OrbitControls" node toe aan de "Sequence".
2. Disable de "Allow Panning" en "Allow Zooming" parameters van deze node.
3. Voeg nu aan de de OrbitControls een "Transform" node toe.
4. Voeg nu hieraan de "Sphere" node toe, zet de radius op 0.25.
5. Nu zou je in de render een sphere in het centrum zien. 


::: details Visuele oplossing
![Cables.gl Sphere toevoegen](/gifs/spheretoevoegen.gif)
:::

## Texture aan de Sphere toevoegen

1. Net zoals in de vorige stap moet je nu een texture aan de Sphere geven.
2. Doet dit weer met behulp van de "PhongMaterial" node en de "Texture" node.

[Download de Saturn texture](/textures/saturn.jpg){ download="saturn.jpg" }



## Animatie toevoegen aan de Sphere

1. Voeg een "Timer" node toe aan de Transform node (connect dit aan het "rotY" connectiepunt).
2. In de timer kan je zelf een snelheid kiezen voor de rotatie van de planeet.
3. Eenmaal je dit gedaan heb, heb je eenvoudig een planeet met een rotatie aangemaakt.

::: details Visuele oplossing
![Cables.gl Rotation Toevoegen](/gifs/rotation.gif)
:::

