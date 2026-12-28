// Para las pruebas con Node: el mismo cambio de paquete que hace Metro.
import { registerHooks } from 'node:module';
import lang from './lang.js';

registerHooks({ resolve: (name, ctx, next) => next(lang.swap(ctx.parentURL ?? '', name), ctx) });
