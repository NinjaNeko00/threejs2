// Change is on this line 👇
import {
	ExtrudeGeometry
} from './three.module.js'; 

class TextGeometry extends ExtrudeGeometry {

	constructor( text, parameters = {} ) {

		const font = parameters.font;

		if ( ! ( font && font.isFont ) ) {

			console.error( 'THREE.TextGeometry: font parameter is not an instance of THREE.Font.' );
			return new ExtrudeGeometry();

		}

		const shapes = font.generateShapes( text, parameters.size );

		// translate parameters to ExtrudeGeometry API

		parameters.depth = parameters.height !== undefined ? parameters.height : 50;

		// defaults

		if ( parameters.bevelThickness === undefined ) parameters.bevelThickness = 10;
		if ( parameters.bevelSize === undefined ) parameters.bevelSize = 8;
		if ( parameters.bevelEnabled === undefined ) parameters.bevelEnabled = false;

		super( shapes, parameters );

		this.type = 'TextGeometry';

	}

	copy( source ) {

		super.copy( source );

		this.parameters = JSON.parse( JSON.stringify( source.parameters ) );

		return this;

	}

	toJSON() {

		const data = super.toJSON();

		data.parameters = this.parameters;

		return data;

	}

	static fromJSON( data ) {

		return new TextGeometry( data.parameters.text, data.parameters );

	}

}

export { TextGeometry };