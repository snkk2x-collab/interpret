const React = {
  createElement(Component: () => any) {
    return Component();
  },
};

const Component = () => {
  const trueKey: boolean = true;
  const falseKey: boolean = false;
  const subKey = { subProp: 1 };

  return { data: { trueKey, falseKey, subKey } };
};

export default <Component />;
