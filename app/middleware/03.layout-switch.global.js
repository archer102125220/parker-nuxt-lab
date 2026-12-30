const LAYOUT_SETTING = [
  { name: 'index', layout: 'home' },
  { name: 'home', layout: 'home' },
  // { name: 'swagger-doc', layout: false },
  { path: '/css-drawing/triangle-full-test', layout: 'full-screen' },
  { name: 'virtual-reality-krpano-demo', layout: 'immersive' },
  { path: '/virtual-reality/a-frame/:place()', layout: 'a-frame-engine' }
];

export default defineNuxtRouteMiddleware((to) => {
  const getRouteBaseName = useRouteBaseName();
  const getLocalePath = useLocalePath();

  const routeBaseName = getRouteBaseName(to);

  console.log({ to, ['to.matched']: to.matched });

  const newLayoutName = LAYOUT_SETTING.find(({ path, exact, name }) => {
    const toHrefLocalePath =
      typeof path === 'string' && path !== '' ? getLocalePath(path) : undefined;
    const toMatchedPath = to.matched?.[0].path || '';
    console.log({
      toHrefLocalePath,
      to,
      routeBaseName,
      ['toHrefLocalePath === toMatchedPath']: toHrefLocalePath === toMatchedPath
    });

    return (
      (exact === true
        ? toHrefLocalePath === to.href
        : to.href?.includes(toHrefLocalePath) ||
          toHrefLocalePath === toMatchedPath) || routeBaseName === name
    );
    // to.name === name
  })?.layout;

  setPageLayout(
    typeof newLayoutName === 'string' || newLayoutName === false
      ? newLayoutName
      : 'default'
  );
});
