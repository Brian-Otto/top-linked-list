import Node from "./Node.js";

class LinkedList {
    headNode: Node | null;
    tailNode: Node | null;
    length: number;

    constructor(headValue: any | null = null) {
        const node = headValue ? new Node(headValue) : null;
        this.headNode = node
        this.tailNode = node
        this.length = node ? 1 : 0;
    }

    append(value: any) {
        const node = new Node(value);
        if (!this.tailNode) {
            this.headNode = node;
            this.tailNode = node;
        } else {
            this.tailNode.nextNode = node;
            this.tailNode = node;
        }
        this.length++;
    }

    prepend(value: any) {
        const node = new Node(value)
        node.nextNode = this.headNode;
        this.headNode = node;
        if (!this.tailNode) this.tailNode = node;
        this.length++;
    }

    size() {
        return this.length;
    }

    head() {
        return this.headNode ? this.headNode : undefined;
    }

    tail() {
        return this.tailNode ? this.tailNode : undefined;
    }

    at(index: number) {
        if (!Number.isInteger(index) || index > this.length - 1 || index < 0
    ) {
            return undefined
        }
        let currentNode: any = this.headNode;
        for (let i = 0; i < index; i++) {
            currentNode = currentNode.nextNode;
        }
        return currentNode.value
    }

    pop() {
        if (!this.headNode) {
            return undefined
        }
        const oldHeadNode = this.headNode;
        if (this.length === 1) {
            this.headNode = null;
            this.tailNode = null;
            this.length = 0;
            return oldHeadNode.value;
        }
        this.headNode = this.headNode.nextNode
        this.length--
        return oldHeadNode.value
    }

    contains(value: any) {
        let currentNode = this.headNode
        if (!currentNode) return false;

        while (true) {
            if (currentNode.value === value) {
                return true;
            }
            if (!currentNode.nextNode) return false
            currentNode = currentNode.nextNode;
        }
    }

    findIndex(value: any) {
        let currentNode = this.headNode;

        for (let i = 0; i < this.length; i++) {
            if (!currentNode) return -1
            if (currentNode.value === value) {
                return i
            }
            currentNode = currentNode?.nextNode
        }
        return -1
    }

    toString() {
        let string = "";
        if (this.length === 0) {
            return string
        }
        let currentNode = this.headNode;
        for (let i = 0; i <= this.length; i++) {
            string += currentNode ? `( ${currentNode.value} ) -> ` : "null"
            if (!currentNode) {
                return string
            }
            currentNode = currentNode.nextNode;
        }
        return string
    }

    /*
    insertAt(index, ...values) {
        // OPTIONAL TODO
    }

    removeAt(index) {
        // OPTIONAL TODO
    }
    */
}

export default LinkedList;