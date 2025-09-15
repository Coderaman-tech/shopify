import '@testing-library/jest-dom';
import { render, screen } from '@testing-library/react';
import HomePage from '@/app/(root)/(home)/page';
import Hero from '@/components/Home/Hero';
import CartSidebar from '@/components/Helper/CartSidebar';


describe('Text on Screen',()=>{
    test('Testing on Hero.jsx',async()=>{
        render(<Hero/>);
        expect(await screen.findByText(/60%/)).toBeInTheDocument();
        expect(await screen.findByText(/Shop Now/)).toBeInTheDocument();
        expect(await screen.findByText(/Explore Now/)).toBeInTheDocument();
    })

});

describe('CSS on Screen',()=>{
    test('CSS on Hero.jsx',()=>{
        const { getByText } = render(<Hero/>)
        const discountText=getByText('60%');
        expect(discountText).toHaveClass('text-orange-500');
        const button = getByText('Shop Now');
        expect(button).toHaveClass('bg-blue-700');

    });
})