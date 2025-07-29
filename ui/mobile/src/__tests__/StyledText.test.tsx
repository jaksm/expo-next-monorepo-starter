import { MonoText } from '../StyledText';

describe('MonoText', () => {
  it('should be a valid React component', () => {
    console.log('MonoText', MonoText);
    expect(typeof MonoText).toBe('function');
  });

  it('should export MonoText component', () => {
    expect(MonoText).toBeDefined();
  });
});
