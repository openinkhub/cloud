import 'server-only';
import { engine } from './engine';
import type { LayerList } from './layers';

export async function getLayers(token: string, month?: string) {
  return engine<LayerList>(`/api/v1/portal/layers${month ? `?month=${encodeURIComponent(month)}` : ''}`, { token });
}
