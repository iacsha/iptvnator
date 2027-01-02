import { catalogGenreMask } from '@iptvnator/shared/interfaces/catalog-genres';
import { catalogRowGenreMask } from './library-index.build';

describe('catalogRowGenreMask', () => {
    it('uses the provider genre when the list row has one', () => {
        expect(catalogRowGenreMask('Drama, Crime', 'movie', 'VOD | Action')).toBe(
            catalogGenreMask('Drama, Crime')
        );
        expect(catalogRowGenreMask('Drama', 'series', undefined)).toBe(
            catalogGenreMask('Drama')
        );
    });

    it('derives a movie genre from a category name that maps', () => {
        const mask = catalogRowGenreMask(null, 'movie', 'VOD | Action');
        expect(mask).toBe(catalogGenreMask('VOD | Action'));
        expect(mask).not.toBe(0);
    });

    it('derives a series genre from the category when the list row names none', () => {
        expect(catalogRowGenreMask('', 'series', 'Series | Thriller')).toBe(
            catalogGenreMask('Series | Thriller')
        );
    });

    it('yields no bits when the category names no known genre', () => {
        expect(catalogRowGenreMask(null, 'movie', 'Movies 2024')).toBe(0);
        expect(catalogRowGenreMask(null, 'movie', undefined)).toBe(0);
    });

    it('never derives a genre for live, even with a genre-like category', () => {
        expect(catalogRowGenreMask(null, 'live', 'TV | Drama')).toBe(0);
    });
});
