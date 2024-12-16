#  Ruimteschip toevoegen die de muis volgt (15 min)

## Ruimteschip toevoegen

1. Voeg een nieuwe "Transform" node toe aan de "Sequence".
2. Voeg nu een "BasicMaterial" node toe en hieraan een simpele "Rectangle" node aan.
3. Download nu het gegeven ruimteschip of zoek zelf voor een goede **png** afbeelding die je als schip wil gebruiken.
4. Upload het bestand naar de files, en voeg nu aan de "BasicMaterial" node een "Texture" node toe waarbij je jouw afbeelding kiest als texture.
5. Nu zou je jouw ruimteschip zien in jouw scene.

[Download het ruimteschip](/textures/spaceship.png){ download="spaceship.png" }

::: details Visuele oplossing
![Cables.gl spaceship toevoegen](/gifs/spaceship.gif)
:::

## Zorgen dat het spaceship altijd voor alles vliegt

1. Verander de "posZ" parameter van "Transform" node aan naar 1.5, dit zal ervoor zorgen dat het altijd voor de planeet zal vliegen.

::: info
Nu zal je zien dat het ruimteschip veel te groot is, geen zorgen. Dit wordt in een latere stap opgelost.
:::


## Mousetracking toevoegen

1. Start met een "Mouse" node toe te voegen, deze node zal de movement en positie van jouw muis tracken.
2. Zet de "Coordinates" parameter op "-1 to 1".
3. Om ervoor te zorgen dat het ruimteschip onze muis zal volgen kunnen we dus eenvoudig de "x-connection" van de "Mouse" verbinden met de "posX-connection" van de "Transform" node, dit kunnen we dan ook doen voor de y-coördinaat.

::: info Tussenstop
Nu zou het ruimteschip jouw muis al moeten volgen, maar het is niet perfect accuraat. In volgende stap leg ik uit hoe je dit kan oplossen.
::: 

4.  Verander de "Coordinates" parameter naar "Pixel" zoals het oorspronkelijk was. 

::: info Probleem
Het probleem nu is dat we het ruimteschip nergens meer zien...
::: 

5. Voeg nu een "PixelProjection" node toe tussen de "Sequence" en de "Transform", dit zorgt ervoor dat alle coördinaten omgezet worden naar een pixel coördinaat systeem.

::: warning Opgelet
Aangezien alles onder de "PixelProjection" omgezet is naar pixels, betekent dit dat de "Rectangle" node ook in pixels staat. Verander dus de waarden van de "width" en "height" van het ruimteschip, zodat deze zichtbaar wordt.
:::

::: details Visuele oplossing
#### Mouse tracking node toevoegen
![Cables.gl Mouse toevoegen](/gifs/mouse1.gif)

#### PixelProjection toevoegen en het ruimteschip correct schalen
![Cables.gl pixelprojection toevoegen](/gifs/mouse2.gif)
:::


