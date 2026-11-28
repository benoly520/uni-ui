import { expect, it, vi } from 'vitest';
import { Input, NumberInput } from '../../src/plain/index';
import { mount, fire } from '../helpers';

for (const [name, Component, initial, changed] of [
  ['Input', Input, 'initial', 'external'],
  ['NumberInput', NumberInput, 12, 34],
] as const) {
  it(`${name} 受控更新保留节点、焦点及选区`, async () => {
    const view = await mount('plain', Component, { value: initial });
    const input = view.host.querySelector('input')!;
    input.focus();
    await view.update({ value: changed });
    expect(view.host.querySelector('input')).toBe(input);
    expect(document.activeElement).toBe(input);
    expect(input.value).toBe(String(changed));
    if (name === 'Input') {
      input.setSelectionRange(1, 3);
      await fire('plain', input, 'input');
      expect(input.selectionStart).toBe(1);
      expect(input.selectionEnd).toBe(3);
    }
  });

  it(`${name} defaultValue 仅作初始快照`, async () => {
    const onChange = vi.fn();
    const view = await mount('plain', Component, { defaultValue: initial, onChange });
    const input = view.host.querySelector('input')!;
    input.focus();
    input.value = '56';
    await fire('plain', input, 'input');
    if (name === 'NumberInput') await fire('plain', input, 'blur');
    await view.update({ defaultValue: changed });
    expect(view.host.querySelector('input')).toBe(input);
    expect(document.activeElement).toBe(input);
    expect(input.value).toBe('56');
    expect(String(onChange.mock.lastCall?.[0])).toBe('56');
  });
}
