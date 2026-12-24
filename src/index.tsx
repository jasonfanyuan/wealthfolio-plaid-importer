import type { AddonEnableFunction } from '@wealthfolio/addon-sdk';
import { host } from './ui/common';
import { AddonRoute } from './ui/page';

const enable: AddonEnableFunction = (ctx) => {
  host.ctx = ctx;
  ctx.router.add({ id: 'plaid-importer', path: '/addons/plaid-importer', component: AddonRoute });
  const item = ctx.sidebar.addItem({ id: 'plaid-importer', label: 'Plaid Importer', icon: 'plugs-connected', route: '/addons/plaid-importer', order: 100 });
  ctx.onDisable(() => {
    item.remove();
    host.ctx = undefined;
    host.engine = undefined;
  });
};

export default enable;
