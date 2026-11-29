interface AmberStudy {
  stem: string
  specimen: string
  featured?: true
}

export const insectAmber: readonly AmberStudy[] = [
  { stem: 'Amber-05-Tablet-Cherry', specimen: 'Schistocerca grasshopper', featured: true },
  { stem: 'Amber-06-Lens-Tawny', specimen: 'Palaeoiresina cassolai fossil beetle', featured: true },
  { stem: 'Amber-08-Wedge-Honey', specimen: 'Vera Pot 1 wasp B' },
  { stem: 'Amber-09-Nodule-Champagne', specimen: 'Vera Pot 1 wasp C' },
  { stem: 'Amber-11-Pebble-Lemon', specimen: 'Vera Pot 2 yellow jacket B' },
  { stem: 'Amber-14-Lens-Apricot', specimen: 'Vera Pot 4 gold digger wasp' },
  { stem: 'Amber-15-Kidney-Honey', specimen: 'Vera Pot 4 ladybird A' },
  { stem: 'Amber-17-Nodule-Cognac', specimen: 'BugNIST blow fly 1-040' },
  { stem: 'Amber-18-Drop-Lemon', specimen: 'BugNIST 3-020', featured: true },
  { stem: 'Amber-20-Splinter-Tawny', specimen: 'BugNIST 11-009' },
  { stem: 'Amber-26-Drop-Cherry', specimen: 'Schistocerca grasshopper' },
  { stem: 'Amber-27-Pebble-Tawny', specimen: 'Vera Pot 1 wasp A' },
  { stem: 'Amber-28-Splinter-Apricot', specimen: 'Vera Pot 1 wasp B', featured: true },
  { stem: 'Amber-29-Tablet-Honey', specimen: 'Vera Pot 1 wasp C' },
  { stem: 'Amber-30-Lens-Champagne', specimen: 'Vera Pot 2 yellow jacket A' },
  { stem: 'Amber-32-Wedge-Lemon', specimen: 'Vera Pot 3 gold digger wasp' },
  { stem: 'Amber-36-Splinter-Honey', specimen: 'American burying beetle' },
]

export const featuredInsectAmber = insectAmber.filter(study => study.featured)
