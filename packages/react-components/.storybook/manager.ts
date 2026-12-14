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
