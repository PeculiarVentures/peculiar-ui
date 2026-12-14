import { addons } from 'storybook/manager-api';
import { themeLight } from './themes';

addons.setConfig({
  isFullscreen: false,
  layout: {
    showPanel: true,
    panelPosition: 'bottom',
  },
  isToolshown: true,
  theme: themeLight,
});

// `*Example` stories exist only to be embedded in MDX docs pages.
addons.register('peculiar/hide-examples', (api) => {
  void api.setFilter('hide-examples', (item) => !item.name.includes('Example'));
});
