import { FilterPosts } from './filter-posts';

describe('FilterPostsPipe', () => {
  it('create an instance', () => {
    const pipe = new FilterPosts();
    expect(pipe).toBeTruthy();
  });
});
