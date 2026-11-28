import * as components from '../../src/react/index';
import { componentContract } from '../contracts';
import { feedbackContract } from '../feedback';
import { interactionContract } from '../interactions';

feedbackContract('react', components);

componentContract('react', components);
interactionContract('react', components);
