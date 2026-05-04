from fastapi import FastAPI, Body
from typing import Dict
from collections import defaultdict, deque
from fastapi.middleware.cors import CORSMiddleware

app = FastAPI()

origins = [
    "http://localhost:3000",
]

app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,
    allow_credentials=True,
    allow_methods=["*"],  
    allow_headers=["*"],)  

@app.get('/')
def read_root():
    return {'Ping': 'Pong'}

def check_if_dag(nodes, edges):
    node_ids = set(node['id'] for node in nodes)
    print(node_ids)
    
    graph = defaultdict(list)
    in_degree = {node: 0 for node in node_ids}

    for edge in edges:
        src = edge["source"]
        tgt = edge["target"]

        graph[src].append(tgt)
        in_degree[tgt] += 1

    queue = deque([node for node in node_ids if in_degree[node] == 0])

    visited_count = 0

    while queue:
        node = queue.popleft()
        visited_count += 1

        for neighbor in graph[node]:
            in_degree[neighbor] -= 1
            if in_degree[neighbor] == 0:
                queue.append(neighbor)

    return visited_count == len(node_ids)

@app.post('/pipelines/parse')
def parse_pipeline(pipeline: Dict = Body(...)):
    nodes = pipeline.get('nodes', [])
    edges = pipeline.get('edges', [])
    
    try:
        num_nodes = len(nodes)
        num_edges = len(edges)
        is_dag = check_if_dag(nodes, edges)

        return {
            'num_nodes': num_nodes,
            'num_edges': num_edges,
            'is_dag': is_dag
        }
    
    except Exception as e:
        print(f"Backend Error: {e}")
        return {"error": str(e)}, 500