import * as components from '../../src/vue/index';
import { dataContract } from '../data-contract';
import { dateContract } from '../date-contract';
import { inputContract } from '../input-contract';
import { selectContract } from '../select-contract';

inputContract('vue', components);

selectContract('vue', components);

dataContract('vue', components);
dateContract('vue', components);
