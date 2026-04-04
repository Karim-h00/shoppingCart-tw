export class MousePosition {
    x: number = 0;
    y: number = 0;
    
    update(x: number, y: number) {
        this.x = x;
        this.y = y;
    }
    
    getDistance(other: { x: number; y: number }): number {
        return Math.sqrt(
            Math.pow(this.x - other.x, 2) + 
            Math.pow(this.y - other.y, 2)
        );
    }
}

export class ElementPosition {
    x: number = 0;
    y: number = 0;
    
    update(x: number, y: number) {
        this.x = x;
        this.y = y;
    }
    
    lerp(target: { x: number; y: number }, speed: number) {
        this.x += (target.x - this.x) * speed;
        this.y += (target.y - this.y) * speed;
    }
}