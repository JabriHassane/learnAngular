import { ChangeDetectionStrategy, Component, computed, effect, signal } from '@angular/core';
import { CollectionItemCard } from './components/collection-item-card/collection-item-card';
import { CollectionItem } from './models/collection-item';
import { SearchBar } from './components/search-bar/search-bar';

@Component({
  selector: 'app-root',
  imports: [CollectionItemCard, SearchBar],
  templateUrl: './app.html',
  styleUrl: './app.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class App {

  searchText = '';
  clickCount = 0;

  pokemon! : CollectionItem;
  miniPokemon! : CollectionItem;

  itemList: CollectionItem[] = [];
  selectedItemIndex = signal(0);
  selectedItem = computed(() => this.itemList[this.selectedItemIndex()]);

  logEffect = effect(() =>{
    console.log(this.selectedItemIndex(), this.selectedItem());
  });

  constructor() {
    this.pokemon = new CollectionItem();
    this.pokemon.name = 'Charizard';
    this.pokemon.description = 'Charizard is a Fire/Flying-type Pokémon known for its powerful flames and majestic wings. It evolves from Charmeleon and is the final form of Charmander. Charizard is a popular choice among trainers for its strength and versatility in battles.';
    this.pokemon.rarity = 'Legendary';
    this.pokemon.price = 500;
    this.pokemon.image = 'img/image3.png';

    this.miniPokemon = new CollectionItem();
    this.miniPokemon.name = 'Pikachu';
    this.miniPokemon.description = 'Pikachu is an Electric-type Pokémon known for its cute appearance and powerful thunder attacks. It evolves from Pichu and is one of the most recognizable Pokémon.';
    this.miniPokemon.rarity = 'Common';
    this.miniPokemon.price = 100;
    this.miniPokemon.image = 'img/image0.png';

    this.itemList = [this.pokemon, this.miniPokemon];
  }

  increamentCount() {
    this.clickCount++;
  }

  incrementIndex(){
    const currentValue = this.selectedItemIndex();
    this.selectedItemIndex.update((currentValue) => (currentValue + 1) % this.itemList.length);
  }

}
