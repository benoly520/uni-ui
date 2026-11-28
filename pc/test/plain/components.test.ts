import * as components from '../../src/plain/index';
import { componentContract } from '../contracts';
import { feedbackContract } from '../feedback';
import { interactionContract } from '../interactions';

feedbackContract('plain', components);

componentContract('plain', components);
interactionContract('plain', components);
