# Ruimte achtergrond toevoegen (5 min)

## Basis opzetten van het project

1. Voeg de "MainLoop" operator toe aan jouw project.
2. Voeg hierna een "Sequence" operator toe en connect deze met de "MainLoop".

::: tip TIPS
Klik op "Esc" om snel ops te kunnen zoeken en toevoegen.  
Sleep vanuit een op naar een lege ruimte om snel een nieuwe op te connecten.
:::

::: details Visuele oplossing
![Cables.gl MainLoop Setup](/gifs/mainloop.gif)
:::

## Achtergrond toevoegen

1. Voeg een "Transform" node toe aan de "Sequence"
2. Voeg nu hieraan een "Rectangle" node toe.
3. Pas nu de "PosZ" van de Transform aan naar -1 zodat de achtergrond verder staat van het centrum van de scene.
4. Maak nu de "Width" en de "Height" van de Rectangle 10.

::: details Visuele oplossing
![Cables.gl Background Toevoegen](/gifs/background.gif)
:::

## Texture toevoegen aan de background

1. Voeg nu een "PhongMaterial" node toe tussen de Transform en de Rectangle. Dit doe je door te klikken in het midden van de connectie van die 2.
2. Connect nu de "Diffuse Texture"-conection point aan een "Texture" node.
3. Klik nu op de node, en klik op "file" en upload het gegeven texture bestand. Selecteer deze na het uploaden!

[Download de space texture](/textures/space.jpg){ download="space.jpg" }

::: details Visuele oplossing
#### Background texture-node toevoegen
![Cables.gl Background texture toevoegen](/gifs/backgroundphong.gif)

#### Background texture file uploaden
![Cables.gl Background texture file uploaden](/gifs/texturespace.gif)

#### Background texture resultaat
![Cables.gl Background texture resultaat](/images/background_result.png)
:::
