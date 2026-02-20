import React from 'react'

const ShippingTwo = () => {
  const shippingItems = [
    {
      id: 1,
      icon: 'ph-car-profile',
      title: 'Free Shipping',
      description: 'Free shipping all over the US'
    },
    {
      id: 2,
      icon: 'ph-hand-heart',
      title: '100% Satisfaction',
      description: 'Free shipping all over the US'
    },
    {
      id: 3,
      icon: 'ph-credit-card',
      title: 'Secure Payments',
      description: 'Free shipping all over the US'
    },
    {
      id: 4,
      icon: 'ph-chats',
      title: '24/7 Support',
      description: 'Free shipping all over the US'
    }
  ]

  return (
    <section className="shipping mb-80" id="shipping">
      <div className="container container-lg">
        <div className="row gy-4">
          {shippingItems.map((item) => (
            <div key={item.id} className="col-xxl-3 col-sm-6">
              <div className="shipping-item flex-align gap-16 rounded-16 bg-main-two-50 hover-bg-main-100 transition-2">
                <span className="w-56 h-56 flex-center rounded-circle bg-main-two-600 text-white text-32 flex-shrink-0">
                  <i className={`ph-fill ${item.icon}`} />
                </span>
                <div className="">
                  <h6 className="mb-0">{item.title}</h6>
                  <span className="text-sm text-heading">
                    {item.description}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default ShippingTwo