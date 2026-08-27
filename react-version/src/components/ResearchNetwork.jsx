import { useEffect, useRef, useState } from 'react';
import {
    forceSimulation,
    forceLink,
    forceManyBody,
    forceCenter,
    forceCollide
} from 'd3-force';

function ResearchNetwork({
    researchers,
    onResearcherClick
}) {
    const containerRef = useRef(null);
    const simulationRef = useRef(null);

    const [size, setSize] = useState({
        width: 900,
        height: 650
    });

    const [transform, setTransform] = useState({
        x: 0,
        y: 0,
        k: 1
    });

    function handleWheel(event) {
        event.preventDefault();

        const rect = containerRef.current?.getBoundingClientRect();

        if (!rect) return;

        const mouseX = event.clientX - rect.left;
        const mouseY = event.clientY - rect.top;

        const scaleFactor =
            event.deltaY < 0 ? 1.1 : 0.9;

        setTransform((current) => {
            const newScale = Math.max(
            0.3,
            Math.min(5, current.k * scaleFactor)
            );

            // Position of the mouse in graph coordinates
            const worldX =
            (mouseX - current.x) / current.k;

            const worldY =
            (mouseY - current.y) / current.k;

            return {
            k: newScale,

            // Keep the point underneath the mouse stationary
            x: mouseX - worldX * newScale,
            y: mouseY - worldY * newScale
            };
        });
    }

    useEffect(() => {
        const container = containerRef.current;

        if (!container) return;

        const wheelHandler = (event) => {
            handleWheel(event);
        };

        container.addEventListener('wheel', wheelHandler, {
            passive: false
        });

        return () => {
            container.removeEventListener('wheel', wheelHandler);
        };
    }, []);

    function handlePointerDown(event) {
        // Left mouse button only
        if (event.button !== 0) return;

        // Don't pan when clicking a node
        if (event.target.closest('.network-node')) {
            return;
        }

        event.preventDefault();

        const startX = event.clientX;
        const startY = event.clientY;

        const startTransform = { ...transform };

    function handlePointerMove(moveEvent) {
        const dx = moveEvent.clientX - startX;
        const dy = moveEvent.clientY - startY;

        setTransform({
        ...startTransform,
        x: startTransform.x + dx,
        y: startTransform.y + dy
        });
    }

    function handlePointerUp() {
        window.removeEventListener(
        'pointermove',
        handlePointerMove
        );

        window.removeEventListener(
        'pointerup',
        handlePointerUp
        );
    }

    window.addEventListener(
        'pointermove',
        handlePointerMove
    );

    window.addEventListener(
        'pointerup',
        handlePointerUp
    );
    }

    const [, forceRender] = useState(0);

    const expertiseNames = [
        ...new Set(
        researchers.flatMap(
            (researcher) => researcher.expertise || []
        )
        )
    ];

    const nodes = useRef([]);
    const links = useRef([]);

    useEffect(() => {
        const expertiseNodes = expertiseNames.map((name) => ({
        id: `expertise-${name}`,
        label: name,
        type: 'expertise'
    }));

    const researcherNodes = researchers.map((researcher) => ({
      id: `researcher-${researcher.pureId}`,
      researcherId: researcher.pureId,
      label: researcher.name,
      photoUrl: researcher.photoUrl,
      researcher,
      type: 'researcher'
    }));

    const networkLinks = [];

    researchers.forEach((researcher) => {
      researcher.expertise?.forEach((expertise) => {
        networkLinks.push({
          source: `researcher-${researcher.pureId}`,
          target: `expertise-${expertise}`
        });
      });
    });

    nodes.current = [
      ...expertiseNodes,
      ...researcherNodes
    ];

    links.current = networkLinks;

    const simulation = forceSimulation(nodes.current)
      .force(
        'link',
        forceLink(links.current)
          .id((node) => node.id)
          .distance(150)
          .strength(0.3)
      )
      .force(
        'charge',
        forceManyBody()
          .strength((node) =>
            node.type === 'expertise' ? -700 : -300
          )
      )
      .force(
        'center',
        forceCenter(
          size.width / 2,
          size.height / 2
        )
      )
      .force(
        'collision',
        forceCollide()
          .radius((node) =>
            node.type === 'expertise' ? 70 : 35
          )
      )
      .on('tick', () => {
        forceRender((value) => value + 1);
      });

    simulationRef.current = simulation;

    return () => {
      simulation.stop();
    };
  }, [researchers, size.width, size.height]);

  useEffect(() => {
    if (!containerRef.current) return;
    if (typeof ResizeObserver === 'undefined') return;

    const observer = new ResizeObserver((entries) => {  
        const rect = entries[0].contentRect;

        setSize({
            width: rect.width,
            height: 650
        });
    });

    observer.observe(containerRef.current);

    return () => observer.disconnect();
  }, []);

  return (
    <div
        ref={containerRef}
        className="network-container"
        onPointerDown={handlePointerDown}
        >
    <svg
        width={size.width}
        height={size.height}
        className="network-svg"
        >

        <g
            transform={`
            translate(${transform.x}, ${transform.y})
            scale(${transform.k})
            `}
        >

            {links.current.map((link, index) => {
            const source =
                typeof link.source === 'object'
                ? link.source
                : nodes.current.find(
                    (node) => node.id === link.source
                    );

            const target =
                typeof link.target === 'object'
                ? link.target
                : nodes.current.find(
                    (node) => node.id === link.target
                    );

            if (!source || !target) return null;

            return (
                <line
                key={index}
                x1={source.x ?? 0}
                y1={source.y ?? 0}
                x2={target.x ?? 0}
                y2={target.y ?? 0}
                className="network-link"
                />
            );
            })}


            {nodes.current.map((node) => (
            <g
                key={node.id}
                transform={`
                translate(
                    ${node.x ?? 0},
                    ${node.y ?? 0}
                )
                `}
                className={`network-node ${node.type}`}
                onClick={() => {
                if (
                    node.type === 'researcher' &&
                    onResearcherClick
                ) {
                    onResearcherClick(node.researcher);
                }
                }}
            >

                {node.type === 'expertise' ? (
                <>
                    <circle
                    r="52"
                    className="expertise-node-circle"
                    />

                    <text
                    className="expertise-node-label"
                    textAnchor="middle"
                    dominantBaseline="middle"
                    >
                    {node.label}
                    </text>
                </>
                ) : (
                <>
                    <circle
                    r="25"
                    className="researcher-node-circle"
                    />

                    <text
                    className="researcher-node-label"
                    x="32"
                    y="4"
                    >
                    {node.label}
                    </text>
                </>
                )}

            </g>
            ))}

        </g>

        </svg>
    </div>
  );
}

export default ResearchNetwork;