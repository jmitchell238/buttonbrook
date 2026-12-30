import './view/style.css';
import Phaser from 'phaser';
import index from '#index';
import { Audio } from './platform/audio';
import { detectHub } from './platform/hub';
import { SaveStore, idbStore } from './platform/storage';
import { startUpdates } from './platform/update';
import { App } from './view/app';
import { ArtStore } from './view/art';
import { MapScene } from './view/screens/map';
import { PlayScene } from './view/screens/play';
import { SewScene } from './view/screens/sew';
import { StartScene } from './view/screens/start';
import { StoreScene } from './view/screens/store';

function stuck(err: unknown): void {
  console.error(err);
  document.getElementById('loading')?.classList.add('stuck');
}

async function start(): Promise<void> {
  const art = new ArtStore(index);
  // The places, packs and doll pieces.
  await art.loadShared();
  const app = new App(art, new Audio(), new SaveStore(idbStore()), detectHub());
  // Opening a save place is what proves storage works; a failure there shows Try again and writes nothing.
  startUpdates(() => !app.game);

  const phaser = new Phaser.Game({
    type: Phaser.WEBGL,
    parent: 'game',
    banner: false,
    transparent: false,
    backgroundColor: '#f6e3c5',
    scale: { mode: Phaser.Scale.NONE, width: 800, height: 600 },
    input: { mouse: false, touch: false, keyboard: false, gamepad: false },
    audio: { noAudio: true },
    render: { antialias: true, powerPreference: 'high-performance' },
    scene: [],
    callbacks: {
      preBoot: (game) => game.registry.set('app', app),
    },
  });
  phaser.events.once(Phaser.Core.Events.READY, () => {
    app.attach(phaser);
    for (const [key, scene] of [['start', StartScene], ['map', MapScene], ['store', StoreScene], ['play', PlayScene], ['sew', SewScene]] as const) phaser.scene.add(key, scene, false);
    phaser.scene.start('start');
    document.getElementById('loading')?.remove();
  });
  (window as unknown as { __buttonbrook: App }).__buttonbrook = app;
}

start().catch(stuck);
