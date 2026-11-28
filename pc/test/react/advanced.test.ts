import * as components from '../../src/react/index';
import { dataContract } from '../data-contract';
import { dateContract } from '../date-contract';
import { inputContract } from '../input-contract';
import { selectContract } from '../select-contract';

inputContract('react', components);

selectContract('react', components);

dataContract('react', components);
dateContract('react', components);
