
import { Enso, css, html, lifecycle, watches } from 'ensojs';
import { registerAll } from 'ensojs/inline';

import '@components/codeView.enso';
import '@components/annotatedCodeView.enso';

import DocStyles from "@styles/documentation.css?inline";
import Reset from "@styles/reset.css?inline";


const sections = [
    {
        id: "enso-imports",
        title: "Enso Inline Imports",
        description:
            "Add this module script to your document's <head>. " + 
            "It scans the document once parsing has finished and registers " +
            "any inline component definitions.",
        related: [],
        code:
`<script
    src="https://esm.run/ensojs@1.1/inline"
    type="module"
></script>`
    },
    {
        id: "enso-component",
        title: "Enso Component Templates",
        description:
            "Declare a component using a <template> element with is=\"enso-component\". " +
            "The required tag attribute specifies its custom element name. Add replace " +
            "to replace the definition with a live instance of the component. Other " +
            "attributes, such as value=\"5\", are copied to that instance; is, tag, and " +
            "replace are excluded.",
        code:
`<template is="enso-component"
    tag="tiny-counter"
    replace
    value="5"
>
`
    },
    {
        id: "enso-setup-script",
        title: "Setup Script",
        description:
            "The setup script runs once when the component is defined. Use a <script type=\"enso\"> " +
            "element and pass objects to watched(), expose(), settings(), and script() to configure " +
            "the component. Component methods can access variables declared in the setup script; " +
            "these variables are shared across instances. The helpers prop, attr, computed, and " + 
            "watches, and the lifecycle object, are available without imports.",
        code:
`<script type="enso">
    watched({
        value: attr(0)
    });

    script({
        increment() { this.value++; },
        decrement() { this.value--; },
        change(value) {
            const v = Number(value);

            this.value = (!Number.isNaN(v)) ? 
                v : this.value;
        }
    });
</script>`,
        related: [

            { title: "expose", href: "components-expose" },
            { title: "watched", href: "components-watched" },
            { title: "script", href: "components-script" },
            { title: "settings", href: "components-settings" },
        ]
    },
    {
        id: "enso-style-tag",
        title: "Styles",
        description: 
            "Style tags provide styles to be included by the component as static styles. These " +
            "can be inline CSS or external sheets, and you can have as many style tags as you like. " +
            "These styles will be shared by all components as adopted stylesheets, so will only be " +
            "loaded and defined once. When loading external sheets the path is relative to the HTML " +
            "document.",
        code:
`<style src="../styles/reset.css"></style>
<style>
    :host{
        display: flex;
        justify-content: space-between;
        align-items: center;
    }
    button {
        padding: 0.15em 0.5em;
    }
    input {
        border: none;
        appearance: none;
        -webkit-appearance: none;
        -moz-appearance: textfield;
        text-align: center;
        min-width: 0;
        flex: 1;
        margin: 0;
    }
</style>`
    },
    {
        id: "enso-template-tag",
        title: "Enso Templates",
        description: 
            "The template tag is used to define the component's internal HTML template. " +
            "If you include a style tag here, the styles will be local to each component " +
            "instance, so can be reactive with Enso template syntax.",
        code:
`<template>
    <style>
        input {
            color: {{ @:value > 10 ? 'red' : 'black' }};
        }
    </style>

    <button @click="this.decrement">-</button>
    <input
        type="number"
        .value="@:value"
        @change="e=>this.change(e.target.value)"
    />
    <button @click="this.increment">+</button>
</template>

</template>`
    },
];

export default Enso.component('components-inline-page', {
    settings: { useShadow: false },
    expose: { sections },
    styles: [css(Reset), css(DocStyles), css`
        div.overview-page.document {
            max-width: 100%;
        }
        .slim {
            max-width: 720px;
            margin-left: auto;
            margin-right: auto;
        }
        .codepen {
            display: flex;
            justify-content: center;
            align-items: center;
        }
        #tiny-counter-link {
            padding: var(--space-md) var(--space-lg);
            color: var(--secondary-text);
            background: var(--code-back);
            text-decoration: none;
            border-radius: 999px;
            opacity: 0.8;
            border: 1px solid var(--stroke-color);
            box-shadow: color-mix(in srgb, black 15%, transparent 85%) 0px 1px 2px;

            &:hover {
                opacity: 1.0;
            }
            &:active {
                transform: translateY(2px);
                box-shadow: none;
            }
        }
        tiny-counter {
            max-width: 250px;
            margin: auto;
            padding: 1em;
        }
    `],
    
    template: html`
        <div #ref="myRoot" class="overview-page document">
            <section id="enso-component-overview" class="slim">
                <h1>Enso Inline Components</h1>
                <p>
                    Enso Components can also be defined directly in HTML using the inline import.
                    This allows you to use EnsoJS without any external JavaScript files.
                </p>
                <p>
                    Importing the module will automatically scan the document for Enso components
                    and define and register them. It will not discover components inside other
                    templates or defined in shadow roots. To discover these, manually call the registerAll
                    function with the containing element, shadow root, or template's .content. You can
                    also use Enso.inline() to register components one by one by passing the template
                    element definition.
                </p>
            </section>
            <section id="tiny-counter-overview">
                <h2 class="slim">Tiny Counter</h2>
                <p class="slim">
                    The below example is defined directly in the page. Enso reads the definition then
                    removes it from the document and replaces it with a live version of the component.
                    You can see the annotated code below.
                </p>

                <template
                    is="enso-component" 
                    tag="tiny-counter" 
                    replace
                    value="5"
                >
                    <script type="enso">
                        watched({
                            value: attr(0)
                        });

                        script({
                            increment() { this.value++; },
                            decrement() { this.value--; },
                            change(value) {
                                const v = Number(value);

                                this.value = (!Number.isNaN(v)) ? 
                                    v : this.value;
                            }
                        });
                    </script>
                    <style src="../styles/reset.css"></style>
                    <style>
                        :host{
                            display: flex;
                            justify-content: space-between;
                            align-items: center;
                        }
                        button {
                            padding: 0.15em 0.5em;
                        }
                        input {
                            border: none;
                            appearance: none;
                            -webkit-appearance: none;
                            -moz-appearance: textfield;
                            text-align: center;
                            min-width: 0;
                            flex: 1;
                            margin: 0;
                        }
                    </style>

                    <template>
                        <style>
                            input {
                                color: {{ @:value > 10 ? 'red' : 'black' }};
                            }
                        </style>

                        <button @click="this.decrement">-</button>
                        <input
                            type="number"
                            .value="@:value"
                            @change="e=>this.change(e.target.value)"
                        />
                        <button @click="this.increment">+</button>
                    </template>                    
                </template>

                <annotated-code-view
                    .sections="{{ sections }}"
                    language="markup"
                ></annotated-code-view>

            </section>
            <div class="codepen slim">
                <a id="tiny-counter-link"
                    target="_blank"
                    rel="noopener noreferrer"
                    href="https://codepen.io/editor/seanyoung247/pen/01a24b65-b8ab-717d-952b-bdd52fb93e87"
                >
                    Try inline components on CodePen &#x2192;
                </a>
            </div>
        </div>
    `,

    script: {
        setup: watches(function() {
            console.log(this.refs.myRoot);
            registerAll(this.refs.myRoot);
        }, [lifecycle.mount]),

        getHeadings() {
            return [
                { title: "Enso Components", link: "#enso-component-overview" },
                { title: "", link: "#" }
            ];
        },
        getSection() {
            return "docs-components-section";
        }
    }
});
