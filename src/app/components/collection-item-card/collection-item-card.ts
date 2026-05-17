import { ChangeDetectionStrategy, Component, input, InputSignal } from '@angular/core';
import { CollectionItem } from '../../models/collection-item';

@Component({
  selector: 'app-collection-item-card',
  imports: [],
  templateUrl: './collection-item-card.html',
  styleUrls: ['./collection-item-card.css'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CollectionItemCard {
    item :InputSignal<CollectionItem> = input.required<CollectionItem>();
}
