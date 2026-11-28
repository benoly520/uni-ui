import * as components from '../../src/vue/index';
import { componentContract } from '../contracts';
import { feedbackContract } from '../feedback';
import { interactionContract } from '../interactions';

feedbackContract('vue', components);

componentContract('vue', components);
interactionContract('vue', components);
