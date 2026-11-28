import { afterEach } from 'vitest';
import { createElement, act } from 'react';
import { createRoot } from 'react-dom/client';
import { createApp, h, nextTick, reactive } from 'vue';
import { createScope, insert, signal } from 'plain';

const disposers: Array<() => void> = [];

/** 在各端真实渲染器中挂载，并保留可更新的属性。 */
export async function mount(framework: string, Component: any, initial: any = {}) {
  const host = document.createElement('div');
  document.body.append(host);
  let setProps: (props: any) => void;
  let dispose: () => void;
  if (framework === 'react') {
    const root = createRoot(host);
    let props = initial;
    await act(async () => root.render(createElement(Component, props)));
    setProps = (next) => {
      props = { ...props, ...next };
      root.render(createElement(Component, props));
    };
    dispose = () => act(() => root.unmount());
  } else if (framework === 'vue') {
    const { slots, ...attributes } = initial;
    const props = reactive({ ...attributes });
    const app = createApp({ render: () => h(Component, props, slots) });
    app.mount(host);
    setProps = (next) => {
      Object.assign(props, next);
    };
    dispose = () => app.unmount();
  } else {
    const values = new Map(Object.entries(initial).map(([key, value]) => [key, signal(value)]));
    const props = new Proxy({}, {
      get: (_, key: string) => values.get(key)?.(),
    });
    const scope = createScope(() => {
      const node = Component(props);
      insert(host, () => node);
    });
    setProps = (next) => {
      for (const [key, value] of Object.entries(next)) {
        if (!values.has(key)) throw new Error(`Plain 动态属性必须在挂载时声明：${key}`);
        values.get(key)!.set(value);
      }
    };
    dispose = () => scope.dispose();
  }
  let disposed = false;
  const unmount = () => {
    if (disposed) return;
    disposed = true;
    dispose();
    host.remove();
  };
  disposers.push(unmount);
  const update = (next: any) => interact(framework, () => setProps(next));
  return { host, update, setProps, unmount };
}

/** 使用框架刷新边界派发真实 DOM 事件。 */
export async function fire(framework: string, element: Element, type = 'click', init: any = {}) {
  if (!element) throw new Error(`找不到事件目标：${type}`);
  const EventType = type.startsWith('key') ? KeyboardEvent : MouseEvent;
  const dispatch = () => element.dispatchEvent(new EventType(type, { bubbles: true, ...init }));
  if (framework === 'react') await act(async () => { dispatch(); });
  else {
    dispatch();
    await nextTick();
  }
}

/** 在框架刷新边界中执行原生 DOM 操作。 */
export async function interact(framework: string, action: () => void) {
  if (framework === 'react') await act(async () => { action(); });
  else {
    action();
    await nextTick();
  }
}

/** 模拟用户输入，保留 React 原生值追踪的事件语义。 */
export async function typeInput(framework: string, input: HTMLInputElement, value: string) {
  await interact(framework, () => {
    const setter = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value')!.set!;
    setter.call(input, value);
    input.dispatchEvent(new Event('input', { bubbles: true }));
  });
}

afterEach(() => {
  try {
    for (const dispose of disposers.splice(0).reverse()) dispose();
  } finally {
    document.body.replaceChildren();
  }
});
