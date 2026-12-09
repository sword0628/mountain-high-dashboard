import {points} from './itinerary.js';

// City and CDP points are the U.S. Census TIGERweb internal points.
// https://tigerweb.geo.census.gov/tigerwebmain/Files/acs26/tigerweb_acs26_incplace_ca.html
// https://tigerweb.geo.census.gov/tigerwebmain/Files/acs26/tigerweb_acs26_cdp_ca.html
export const routeLandmarks = [
  {id:'ontario',name:'Ontario',lat:34.0393,lon:-117.6064,priority:2},
  {id:'ontario-airport-hotel',name:'Ontario Airport hotel',lat:points.lodging.lat,lon:points.lodging.lon,priority:1,overview:true},
  {id:'rancho-cucamonga',name:'Rancho Cucamonga',lat:34.1306,lon:-117.5622,priority:2},
  {id:'fontana',name:'Fontana',lat:34.0972,lon:-117.4598,priority:2},
  // Public community and junction points. https://www.openstreetmap.org/copyright
  {id:'devore',name:'Devore',lat:34.217346,lon:-117.4022524,priority:2},
  {id:'cajon-junction',name:'Cajon Junction',lat:34.3120566,lon:-117.4744761,priority:1,overview:true},
  // Caltrans SR-138 reference point, 2.3 miles east of CA-2.
  {id:'west-cajon-valley',name:'West Cajon Valley',lat:34.3703,lon:-117.54371,priority:3},
  {id:'mountain-top-junction',name:'Mountain Top Junction',lat:34.3908892,lon:-117.5758779,priority:2},
  {id:'wrightwood',name:'Wrightwood',lat:34.3495,lon:-117.63,priority:1,overview:true},
  {id:'mountain-high-base',name:'Mountain High West',lat:points.base.lat,lon:points.base.lon,priority:1,overview:true},
];
