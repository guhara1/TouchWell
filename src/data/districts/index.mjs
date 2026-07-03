import { gangnamSoutheast } from "./gangnam-southeast.mjs";
import { southwest } from "./southwest.mjs";
import { northwest } from "./northwest.mjs";
import { northeast } from "./northeast.mjs";
import { central } from "./central.mjs";

export const districts = [
  ...gangnamSoutheast,
  ...southwest,
  ...northwest,
  ...northeast,
  ...central,
];
