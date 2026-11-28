import * as components from '../../src/plain/index';
import { dataContract } from '../data-contract';
import { dateContract } from '../date-contract';
import { inputContract } from '../input-contract';
import { selectContract } from '../select-contract';

inputContract('plain', components);

selectContract('plain', components);

dataContract('plain', components);
dateContract('plain', components);
