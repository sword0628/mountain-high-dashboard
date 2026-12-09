import {points} from './itinerary.js';
import {routeLandmarks} from './route-landmarks.js';

const approachTowns = new Set([
  'ontario-airport-hotel',
  'rancho-cucamonga',
  'devore',
  'cajon-junction',
  'west-cajon-valley',
  'mountain-top-junction',
  'wrightwood',
]);

export function routeTowns(segments, resortBase) {
  if (!segments.some(segment => segment.state === 'CA' && segment.geometry?.length >= 2)) return [];

  const towns = routeLandmarks
    .filter(({id}) => approachTowns.has(id))
    .map(({id,name,lat,lon}) => ({
      id,
      name,
      lat,
      lon,
      ...(id === 'ontario-airport-hotel' ? {elevation:points.lodging.elevation} : {}),
    }));

  if (Number.isFinite(resortBase?.lat) && Number.isFinite(resortBase?.lon)) {
    const {lat,lon,elevation}=resortBase;
    towns.push({id:'mountain-high-base',name:'Mountain High West',lat,lon,elevation,resortBase:true});
  }
  return towns;
}
