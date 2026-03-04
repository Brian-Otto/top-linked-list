class Node {
    value: any;
    nextNode: Node | null;
    
    constructor(value: any = null, nextNode: Node | null = null) {
        this.value = value;
        this.nextNode = nextNode;
    }
}

export default Node;