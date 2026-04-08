import React, { useEffect, useRef } from 'react';
import Matter from 'matter-js';

const GravityCanvas = ({ boxCount, gravityValue }) => {
    const sceneRef = useRef(null);
    const engineRef = useRef(Matter.Engine.create());

    useEffect(() => {
        const engine = engineRef.current;
        const render = Matter.Render.create({
            element: sceneRef.current,
            engine: engine,
            options: {
                width: 800,
                height: 500,
                wireframes: false,
                background: '#ffffff'
            }
        });

        engine.world.gravity.y = gravityValue;

        const ground = Matter.Bodies.rectangle(400, 490, 810, 20, {
            isStatic: true,
            render: { fillStyle: '#333' }
        });

        const boxes = Array.from({ length: boxCount }, (_, i) =>
            Matter.Bodies.rectangle(200 + (i * 100), 50, 80, 40, {
                render: { fillStyle: i % 2 === 0 ? '#4285F4' : '#EA4335' }
            })
        );

        Matter.Composite.add(engine.world, [ground, ...boxes]);

        const mouse = Matter.Mouse.create(render.canvas);
        const mouseConstraint = Matter.MouseConstraint.create(engine, {
            mouse: mouse,
            constraint: { stiffness: 0.2, render: { visible: false } }
        });
        Matter.Composite.add(engine.world, mouseConstraint);

        Matter.Render.run(render);
        const runner = Matter.Runner.create();
        Matter.Runner.run(runner, engine);

        return () => {
            Matter.Render.stop(render);
            Matter.Engine.clear(engine);
            render.canvas.remove();
            render.textures = {};
        };
    }, [boxCount, gravityValue]);

    return <div ref={sceneRef} style={{ border: '2px dashed #ccc' }} />;
};

export default GravityCanvas;